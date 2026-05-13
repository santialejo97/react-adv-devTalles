import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import logo from '../logo.svg'
import { Suspense } from 'react'
import { route } from './routes'

export const Navigation = () => {
  return (
    <Suspense >
      <Router>
        <div className="main-layout">
          <nav>
            <img src={logo} alt="React Logo" />
            <ul>
              {
                route.map(({ name, to }) => (
                  <li key={to}>
                    <NavLink to={to} className={({ isActive }) => isActive ? 'nav-active' : ''}>{name}</NavLink>
                  </li>
                ))
              }
            </ul>
          </nav>

          <Routes>
            {
              route.map(({ path, Component }) => (
                <Route key={path} path={path} element={<Component />} />
              ))
            }
          </Routes>
        </div>
      </Router>
    </Suspense>
  )
}
