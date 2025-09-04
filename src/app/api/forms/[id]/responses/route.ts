import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { data } = await request.json()

    // Verificar se o formulário existe e está publicado
    const { id } = await params
    const form = await prisma.form.findUnique({
      where: {
        id,
        isPublished: true
      }
    })

    if (!form) {
      return NextResponse.json(
        { message: 'Formulário não encontrado ou não publicado' },
        { status: 404 }
      )
    }

    // Obter informações da requisição
    const forwarded = request.headers.get('x-forwarded-for')
    const ipAddress = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown'
    const userAgent = request.headers.get('user-agent') || 'unknown'

    // Salvar a resposta
    const response = await prisma.response.create({
      data: {
        formId: id,
        data: data,
        ipAddress,
        userAgent
      }
    })

    return NextResponse.json(response, { status: 201 })
  } catch (error) {
    console.error('Erro ao salvar resposta:', error)
    return NextResponse.json(
      { message: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const skip = (page - 1) * limit

    // Verificar se o formulário existe
    const { id } = await params
    const form = await prisma.form.findUnique({
      where: {
        id
      }
    })

    if (!form) {
      return NextResponse.json(
        { message: 'Formulário não encontrado' },
        { status: 404 }
      )
    }

    // Buscar respostas com paginação
    const [responses, total] = await Promise.all([
      prisma.response.findMany({
        where: {
          formId: id
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip,
        take: limit
      }),
      prisma.response.count({
        where: {
          formId: id
        }
      })
    ])

    return NextResponse.json({
      responses,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Erro ao buscar respostas:', error)
    return NextResponse.json(
      { message: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
