import React from 'react'
import { Route, Routes } from 'react-router-dom'
import App from '../../App'
import PageRender from '../../components/PageRender'
import PokeInforamacoes from '../../Page/PokeInfo'
import PokeList from '../../Page/PokeList'
import AuthPage from '../../Page/Auth/AuthPage'
import ProfilePage from '../../Page/Auth/ProfilePage'
import SharedPokedexPage from '../../Page/Auth/SharedPokedexPage'
import QuizPage from '../../Page/Quiz/QuizPage'
import QuizAnswerPage from '../../Page/Quiz/QuizAnswerPage'
import QuizResultsPage from '../../Page/Quiz/QuizResultsPage'

const SystemRoute: React.FC = () => {

    return (

        <Routes>
            <Route index element={<PageRender pageName="System_Home" pageTitle="Pokedex" renderComponent={<App />} />} />
            <Route path='Pokemons' element={<PageRender pageName="System_Home" pageTitle="Pokedex" renderComponent={<PokeList />} />} />
            <Route path='Pokemons/:id' element={<PageRender pageName="System_Home" pageTitle="Pokedex" renderComponent={<PokeInforamacoes />} />} />
            <Route path='login' element={<AuthPage registerMode={false} />} />
            <Route path='cadastro' element={<AuthPage registerMode />} />
            <Route path='perfil' element={<ProfilePage />} />
            <Route path='compartilhar/:code' element={<SharedPokedexPage />} />
            <Route path='quizzes' element={<QuizPage />} />
            <Route path='quiz/:shareCode' element={<QuizAnswerPage />} />
            <Route path='quizzes/:id/resultados' element={<QuizResultsPage />} />
            {/* Compatibilidade com links gerados por versões anteriores. */}
        </Routes>
    )
}

export default SystemRoute
