/*import express from 'express' // para rodar 'node server.js'/
 import { PrismaClient } from '@prisma/client'
 const prisma = new PrismaClient()
 
const app = express()
app.use(express.json()) // isso é para funcionar o pos
const users = []
app.get('/usuarios',(req, res) =>{
console.log(req)
res.status(200).json(users)
})

app.post('/usuarios', async (req, res)=>{
   await prisma.user.create({
      data:{
        email: req.body.email,
        age: req.body.age,
        name: req.body.name
      }  
    })
    res.status(201).json({message:"usuarios criado com sucesso" })
})
 app.listen(3000)
*/  


import express from 'express'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const app = express()

app.use(express.json())

app.get('/usuarios', async (req, res) => {
  try {
    const users = await prisma.user.findMany()
    res.status(200).json(users)
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar usuários' })
  }
})

app.post('/usuarios', async (req, res) => {
  try {
    const user = await prisma.user.create({
      data: {
        email: req.body.email,
        age: req.body.age,
        name: req.body.name
      }
    })
    res.status(201).json(user)
  } catch (error) {
    res.status(400).json({ error: 'Erro ao criar usuário' })
  }
})

app.put('/usuarios/:id', async (req, res) => {
  try {
    const user = await prisma.user.update({
      where: {
        id: req.params.id
      },
      data: {
        email: req.body.email,
        age: req.body.age,
        name: req.body.name
      }
    })
    res.status(200).json(user)
  } catch (error) {
    res.status(400).json({ error: 'Erro ao atualizar usuário' })
  }
})
app.delete('/usuarios/:id', async (req, res) => {
    await prisma.user.delete({
        where:{
            id: req.params.id,
        }, 
    })
    res.status(200).json({message:"usuario deletado com sucesso"})
})

app.listen(3000, () => {
   console.log('Servidor rodando na porta 3000')
})