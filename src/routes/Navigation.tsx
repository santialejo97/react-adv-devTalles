import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import logo from '../logo.svg'

export const Navigation = () => {
  return (
<<<<<<< Updated upstream
    <Router>
      <div className="main-layout">
        <nav>
          <img src={logo} alt="React Logo" />
          <ul>
            <li>
              <NavLink to="/" className={({ isActive }) => isActive ? 'nav-active' : ''}>Home</NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-active' : ''}>About</NavLink>
            </li>
            <li>
              <NavLink to="/users" className={({ isActive }) => isActive ? 'nav-active' : ''}>Users</NavLink>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/about" element={<h1>About</h1>} />
          <Route path="/users" element={<h1>Users</h1>} />
          <Route path="/" element={<h1>Home</h1>} />
        </Routes>
      </div>
    </Router>
=======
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
>>>>>>> Stashed changes
  )
}
