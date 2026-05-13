import { Button, Container, Nav, Navbar } from "react-bootstrap"
import { FaShoppingCart } from "react-icons/fa"
import { NavLink } from "react-router-dom"
import { useShoppingCart } from "../contex/ShoppingCartContext"


const Navigationbar = () => {
  const { openCart, cartQuantity } = useShoppingCart()
  return (
    <Navbar sticky="top" className="bg-white shadow-sm mb-3">
      <Container>
        <Nav className="me-auto">
          <Nav.Link to="/" as={NavLink}>Home</Nav.Link>
          <Nav.Link to="/store" as={NavLink}>Store</Nav.Link>
          <Nav.Link to="/about" as={NavLink}>About</Nav.Link>
        </Nav>
        {cartQuantity > 0 && (
          <Button onClick={openCart} style={{ width: "3rem", height: "3rem", position: "relative" }}
            variant="outline-primary" className="rounded-circle">
            <FaShoppingCart />

            <div className="rounded-circle bg-danger flex 
          justify-center items-center text-white " style={{
                bottom: -5, right: -5, position: "absolute", height: "1.5rem", width: "1.5rem"
              }}>{cartQuantity}</div>

          </Button>)}
      </Container>
    </Navbar>
  )
}

export default Navigationbar