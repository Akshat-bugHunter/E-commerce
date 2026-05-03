

import { useNavigate } from 'react-router-dom'
function Navbar() {
  const navigate = useNavigate()
  return (
    <div>
      <ul>
        <li>
          <button onClick={()=>navigate("/products")}>Products</button>
        </li>
          <li>
          <button onClick={()=>navigate("/login")}>Login</button>
        </li>
          <li>
          <button onClick={()=>navigate("/signup")}>Signup</button>
        </li>

      </ul>
       
    </div>
  )
}

export default Navbar
