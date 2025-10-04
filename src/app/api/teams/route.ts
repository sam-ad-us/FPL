
import { NextResponse } from 'next/server'
import { getMongoDb } from '@/lib/db'
import { z } from 'zod'

type Member = {
  id: number
  name: string
  mobile?: string
  email?: string
  role?: string
  age?: number
  avatarUrl?: string
}

type TeamDoc = {
  _id?: unknown
  name: string
  slug: string
  role: string
  image?: {
    id: string
    description: string
    imageUrl: string
    imageHint: string
  }
  members?: Member[]
}

export async function GET() {
  try {
    const db = await getMongoDb()
    const teams = await db.collection<TeamDoc>('teams').find({}).toArray()
    return NextResponse.json(teams)
  } catch (error) {
    console.error('Error fetching teams:', error)
    return NextResponse.json({ error: 'Failed to fetch teams' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  const formData = await request.formData()
  const teamName = formData.get('team-name') as string
  const role = (formData.get('role') as string) || 'New Team'
  const logoUrl = formData.get('logo-url') as string | null

  if (!teamName) {
    return NextResponse.json({ success: false, message: 'Team name is required.' }, { status: 400 })
  }

  const slug = teamName.toLowerCase().replace(/\s+/g, '-')
  const doc: TeamDoc = {
    name: teamName,
    slug,
    role,
    members: [],
    ...(logoUrl
      ? {
          image: {
            id: `team-${slug}`,
            description: `Logo for ${teamName}`,
            imageUrl: logoUrl,
            imageHint: 'team logo',
          },
        }
      : {}),
  }

  try {
    const db = await getMongoDb()
    await db.collection<TeamDoc>('teams').updateOne({ slug }, { $setOnInsert: doc }, { upsert: true })
    return NextResponse.json({ success: true, message: `Team "${teamName}" created successfully!` })
  } catch (error) {
    console.error('Error creating team:', error)
    return NextResponse.json({ success: false, message: 'Failed to create team.' }, { status: 500 })
  }
}

const putRequestSchema = z.object({
  slug: z.string(),
  teamName: z.string(),
  role: z.string(),
  logoUrl: z.string().url().optional(),
  // members will be sent as JSON string in a separate field, validate later
})

export async function PUT(request: Request) {
  try {
    const formData = await request.formData()
    const payload = {
      slug: String(formData.get('slug') || ''),
      teamName: String(formData.get('team-name') || ''),
      role: String(formData.get('role') || ''),
      logoUrl: formData.get('logo-url') ? String(formData.get('logo-url')) : undefined,
    }
    const parsed = putRequestSchema.safeParse(payload)
    if (!parsed.success) {
      return NextResponse.json({ success: false, message: 'Invalid data.' }, { status: 400 })
    }

    const { slug, teamName, role, logoUrl } = parsed.data
    const newSlug = teamName.toLowerCase().replace(/\s+/g, '-')

    const update: Partial<TeamDoc> = { name: teamName, role, slug: newSlug }
    if (logoUrl) {
      update.image = {
        id: `team-${newSlug}`,
        description: `Logo for ${teamName}`,
        imageUrl: logoUrl,
        imageHint: 'team logo',
      }
    }

    // Optional: members JSON
    const membersJson = formData.get('members') as string | null
    if (membersJson) {
      try {
        const members = JSON.parse(membersJson) as Member[]
        update.members = members
      } catch {
        // ignore malformed members payload
      }
    }

    const db = await getMongoDb()
    const res = await db.collection<TeamDoc>('teams').updateOne({ slug }, { $set: update })
    if (res.matchedCount === 0) {
      return NextResponse.json({ success: false, message: 'Team not found.' }, { status: 404 })
    }
    return NextResponse.json({ success: true, message: 'Team updated successfully' })
  } catch (error) {
    console.error('Error updating team:', error)
    return NextResponse.json({ success: false, message: 'Failed to update team.' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const slug = searchParams.get('slug')

    if (!slug) {
      return NextResponse.json({ success: false, message: 'Team slug is required.' }, { status: 400 })
    }

    const db = await getMongoDb()
    
    // Delete team
    const teamResult = await db.collection<TeamDoc>('teams').deleteOne({ slug })
    
    if (teamResult.deletedCount === 0) {
      return NextResponse.json({ success: false, message: 'Team not found.' }, { status: 404 })
    }

    // Also delete associated members
    await db.collection('team-members').deleteMany({ teamSlug: slug })

    return NextResponse.json({ 
      success: true, 
      message: 'Team and associated members deleted successfully.' 
    })
  } catch (error) {
    console.error('Error deleting team:', error)
    return NextResponse.json({ success: false, message: 'Failed to delete team.' }, { status: 500 })
  }
}
