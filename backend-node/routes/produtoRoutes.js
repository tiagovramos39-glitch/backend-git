import { Router } from 'express'
import { cadastrarProduto, buscarPorId, listarProdutos, deletar, atualizar } from '../controllers/produtoController.js';

export const produtoRoutes = Router()

produtoRoutes.post('/', cadastrarProduto)
produtoRoutes.get('/', listarProdutos)
produtoRoutes.get('/:id', buscarPorId)
produtoRoutes.delete('/:id', deletar)
produtoRoutes.put('/:id', atualizar)