import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function App() {
  const [showRevisionModal, setShowRevisionModal] = useState(false);

  return (
    <div className="min-h-screen bg-[#d8d0bd] p-6 text-gray-900">
      {/* Header */}
      <header className="flex items-center gap-4 mb-8 bg-[#d8d0bd] p-4 rounded-2xl shadow">
        <img
          src="/carcau-logo.png"
          alt="Logo Carcau Baja"
          className="w-20 h-20 object-contain"
        />
        <div>
          <h1 className="text-3xl font-bold">Correção de problemas - Carcau Baja</h1>
          <p className="text-gray-700 text-sm">Gerenciamento de alterações baseadas no feedback do ICTS</p>
        </div>
      </header>

      {/* Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="rounded-2xl shadow">
          <CardContent className="p-4">
            <p className="text-gray-600">Total de Alterações</p>
            <h2 className="text-3xl font-bold">1</h2>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow">
          <CardContent className="p-4">
            <p className="text-gray-600">Pendente</p>
            <h2 className="text-3xl font-bold">1</h2>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow">
          <CardContent className="p-4">
            <p className="text-gray-600">Em Andamento</p>
            <h2 className="text-3xl font-bold">0</h2>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow">
          <CardContent className="p-4">
            <p className="text-gray-600">Concluído</p>
            <h2 className="text-3xl font-bold">0</h2>
          </CardContent>
        </Card>
      </div>

      {/* Distribuição */}
      <Card className="rounded-2xl shadow mb-8">
        <CardContent className="p-6">
          <h2 className="text-xl font-bold mb-4">Distribuição por Gravidade</h2>
          <div className="space-y-3 text-sm">
            <p>Baixa — 0 (0%)</p>
            <p>Média — 0 (0%)</p>
            <p>Alta — 1 (100%)</p>
            <p>Crítica — 0 (0%)</p>
          </div>
        </CardContent>
      </Card>

      {/* Revisão ICTS */}
      <Card className="rounded-2xl shadow mb-8">
        <CardContent className="p-6">
          <h2 className="text-xl font-bold mb-4">Revisão - ICTS</h2>
          <p className="text-gray-700 mb-4">Nenhuma revisão ICTS registrada ainda</p>
          <Button className="bg-blue-900 text-white" onClick={() => setShowRevisionModal(true)}>Registrar Primeira Revisão</Button>
        </CardContent>
      </Card>

      {showRevisionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-[#f5f1e6] p-6 rounded-2xl w-full max-w-lg shadow-xl">
            <h2 className="text-xl font-bold mb-4">Nova Revisão ICTS</h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-sm">Número da Revisão *</label>
                <input className="w-full p-2 rounded border" placeholder="Ex: 1, 2, 3" />
              </div>
              <div>
                <label className="text-sm">Data da Revisão *</label>
                <input type="date" className="w-full p-2 rounded border" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-sm">Responsável pela Revisão</label>
                <input className="w-full p-2 rounded border" placeholder="Nome do responsável" />
              </div>
              <div>
                <label className="text-sm">Rechecks Necessários</label>
                <input className="w-full p-2 rounded border" placeholder="0" />
              </div>
            </div>

            <div className="mb-4">
              <label className="text-sm">Arquivo do ICTS</label>
              <input className="w-full p-2 rounded border" placeholder="Nome do arquivo ou URL" />
            </div>

            <div className="mb-6">
              <label className="text-sm">Observações</label>
              <textarea className="w-full p-2 rounded border h-20" placeholder="Observações adicionais sobre a revisão"></textarea>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowRevisionModal(false)}>Cancelar</Button>
              <Button className="bg-blue-900 text-white">Criar</Button>
            </div>
          </div>
        </div>
      )}

      {/* Alterações Recentes */}
      <Card className="rounded-2xl shadow mb-8">
        <CardContent className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Alterações Recentes</h2>
            <Button variant="outline">Ver Todas</Button>
          </div>

          <Card className="rounded-xl shadow-sm bg-white">
            <CardContent className="p-4">
              <div className="flex justify-between">
                <h3 className="font-semibold text-lg">Corrigir sistema de freios</h3>
                <span className="text-orange-600 font-medium">Alta</span>
              </div>
              <p className="text-sm text-gray-600">Cláusula: 5.2.1</p>
              <p className="text-sm text-gray-600 mb-2">Responsável: João Silva</p>
              <span className="text-blue-900 font-medium">Pendente</span>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}
