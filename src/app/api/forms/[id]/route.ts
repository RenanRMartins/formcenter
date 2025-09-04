import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()

    if (!userId) {
      return NextResponse.json(
        { message: 'Não autorizado' },
        { status: 401 }
      )
    }

    const { id } = await params
    const form = await prisma.form.findFirst({
      where: {
        id,
        userId: userId
      }
    })

    if (!form) {
      return NextResponse.json(
        { message: 'Formulário não encontrado' },
        { status: 404 }
      )
    }

    return NextResponse.json(form)
  } catch (error) {
    console.error('Erro ao buscar formulário:', error)
    return NextResponse.json(
      { message: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()

    if (!userId) {
      return NextResponse.json(
        { message: 'Não autorizado' },
        { status: 401 }
      )
    }

    const { title, description, fields, isPublished } = await request.json()

    if (!title) {
      return NextResponse.json(
        { message: 'Título é obrigatório' },
        { status: 400 }
      )
    }

    const { id } = await params
    const form = await prisma.form.findFirst({
      where: {
        id,
        userId: userId
      }
    })

    if (!form) {
      return NextResponse.json(
        { message: 'Formulário não encontrado' },
        { status: 404 }
      )
    }

    const updatedForm = await prisma.form.update({
      where: {
        id
      },
      data: {
        title,
        description,
        fields: fields || [],
        isPublished: isPublished !== undefined ? isPublished : form.isPublished
      }
    })

    return NextResponse.json(updatedForm)
  } catch (error) {
    console.error('Erro ao atualizar formulário:', error)
    return NextResponse.json(
      { message: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { userId } = await auth()

    if (!userId) {
      return NextResponse.json(
        { message: 'Não autorizado' },
        { status: 401 }
      )
    }

    const { id } = await params
    const form = await prisma.form.findFirst({
      where: {
        id,
        userId: userId
      }
    })

    if (!form) {
      return NextResponse.json(
        { message: 'Formulário não encontrado' },
        { status: 404 }
      )
    }

    await prisma.form.delete({
      where: {
        id
      }
    })

    return NextResponse.json({ message: 'Formulário deletado com sucesso' })
  } catch (error) {
    console.error('Erro ao deletar formulário:', error)
    return NextResponse.json(
      { message: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}