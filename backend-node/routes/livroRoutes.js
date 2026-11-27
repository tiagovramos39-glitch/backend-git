import { Router } from 'express'
import { cadastrarLivro, buscarPorId, listarLivros, deletar, atualizar } from '../controllers/livroController.js';

export const livroRoutes = Router()

livroRoutes.post('/', cadastrarLivro)
livroRoutes.get('/', listarLivros)
livroRoutes.get('/:id', buscarPorId)
livroRoutes.delete('/:id', deletar)
livroRoutes.put('/:id', atualizar)