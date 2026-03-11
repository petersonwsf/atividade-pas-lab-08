import { useEffect, useState } from 'react'
import './App.css'

function App() {
  
  //Estadoos
  const [estados, setEstados] = useState([])
  const [estadoSelecionado, setEstadoSelecionado] = useState(null)

  //Cidades
  const [cidades, setCidades] = useState([])
  const [cidadeSelecionada, setCidadeSelecionada] = useState(null)

  async function carregaEstados() {
    const estadosResponse = await fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados").then(response => response.json())
    setEstados(estadosResponse)
  }

  async function carregaCidades(sigla) {
    const cidadesResponse = await fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${sigla}/municipios`).then(response => response.json())
    setCidades(cidadesResponse)
  }

  function selecionaCidade(id) {
    const cidadeEscolhida = cidades.find(cidade => cidade.id == id)
    setCidadeSelecionada(cidadeEscolhida)
  }

  useEffect(() => {
    carregaEstados()
  }, [])

  return (
    <div>
      <h1>Dados IBGE</h1>
      <hr />
      <h2>Selecione seu estado</h2>
      <select onChange={(e) => {
        setCidadeSelecionada(null)
        setEstadoSelecionado(e.target.value)
        carregaCidades(e.target.value)
      }} name="estado" id="estado">
        <option value="">Selecione um estado</option>
        {estados.map(estado => (
          <option key={estado.id} value={estado.sigla}>{estado.nome}</option>
        ))}
      </select>
      <hr />
      {estadoSelecionado && (
        <>
          <h2>Selecione sua cidade</h2>
          <select onChange={(e) => selecionaCidade(e.target.value)} name="cidade" id="cidade">
            <option value="">Selecione uma cidade</option>
            {cidades.map(cidade => (
              <option key={cidade.id} value={cidade.id}>{cidade.nome}</option>
            ))}
          </select>
          <hr />
          {cidadeSelecionada && (
            <div>
              <h2>Informações sobre {cidadeSelecionada.nome}</h2>
              <p><span>Nome:</span> {cidadeSelecionada.nome}</p>
              <p><span>Microrregião</span> {cidadeSelecionada.microrregiao?.nome ?? 'Indisponível'}</p>
              <p><span>Mesorregião:</span> {cidadeSelecionada.microrregiao?.mesorregiao?.nome ?? 'Indisponível' }</p>
              <p><span>Estado:</span> {cidadeSelecionada.microrregiao?.mesorregiao?.UF?.nome ?? 'Indisponível'}</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default App
