// tests/friend.controller.test.ts

import test, { before, after, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import sinon from 'sinon'
import { Request, Response } from 'express'

import FriendController from '../src/controllers/friend.controller.js'
import FriendService from '../src/services/friend.service.js'

// Stubs para os métodos do Service que serão mockados
let listAllStub: sinon.SinonStub
let createStub: sinon.SinonStub

// Funções Mock para Request e Response do Express
const createMockResponse = (): Partial<Response> => {
  const res: Partial<Response> = {}
  res.status = sinon.stub().returns(res)
  res.json = sinon.stub().returns(res)
  return res
}

before(async () => {
  // Cria stubs para os métodos do serviço ANTES de qualquer teste
  listAllStub = sinon.stub(FriendService, 'listAll')
  createStub = sinon.stub(FriendService, 'create')
})

afterEach(() => {
  // Reseta o estado dos stubs para que não haja interferência entre testes
  sinon.reset()
})

after(() => {
  // Restaura a função original após todos os testes
  sinon.restore()
})

test.describe('FriendController', () => {
  test('GET /friends should return a list with status 200', async () => {
    const res = createMockResponse()
    const mockFriends = [{ id: 1, name: 'Alice', age: 25 }]

    // Configura o Service para retornar a lista
    listAllStub.resolves(mockFriends)

    const req: Partial<Request> = {}
    await FriendController.index(req as Request, res as Response)

    // Asserções simplificadas
    assert.ok(
      (res.status as sinon.SinonStub).calledWith(200),
      'Status must be 200'
    )
    assert.deepStrictEqual(
      (res.json as sinon.SinonStub).getCall(0).args[0],
      mockFriends,
      'Must return the correct list'
    )
  })

  test('POST /friends should create a friend and return status 201', async () => {
    const res = createMockResponse()
    const req: Partial<Request> = { body: { name: 'Bob', age: 30 } }

    // Configura o Service para retornar o ID
    createStub.resolves([5])

    await FriendController.create(req as Request, res as Response)

    // Asserções simplificadas
    assert.ok(
      createStub.calledWith({ name: 'Bob', age: 30 }),
      'Service must be called with correct data'
    )
    assert.ok(
      (res.status as sinon.SinonStub).calledWith(201),
      'Status must be 201'
    )
    assert.ok(
      (res.json as sinon.SinonStub).calledWithMatch({ data: { id: 5 } }),
      'Must return the new ID'
    )
  })

  // test('POST /friends should return 400 if data is missing', async () => {
  //     const res = createMockResponse();
  //     const req: Partial<Request> = { body: { age: 30 } }; // Missing name

  //     await FriendController.create(req as Request, res as Response);

  //     // Asserções de falha
  //     assert.ok(createStub.notCalled, 'Service should NOT be called on failure');
  //     assert.ok((res.status as sinon.SinonStub).calledWith(400), 'Status must be 400');
  // });
})
