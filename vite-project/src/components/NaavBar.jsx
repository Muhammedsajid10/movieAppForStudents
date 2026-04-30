import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';
import './NaavBar.css';

const NaavBar = () => {
    return (
        <Navbar className="netflix-nav" fixed="top" expand="lg">
            <Container fluid className="px-4">

                {/* Netflix Red Logo */}
                <Navbar.Brand href="#" className="netflix-brand">NETFLIX</Navbar.Brand>

                {/* Mobile toggle */}
                <Navbar.Toggle aria-controls="netflixNav" />

                {/* Nav Links */}
                <Navbar.Collapse id="netflixNav">
                    <Nav className="me-auto">
                        <Nav.Link href="#" className="netflix-nav-link">Home</Nav.Link>
                        <Nav.Link href="#" className="netflix-nav-link">TV Shows</Nav.Link>
                        <Nav.Link href="#" className="netflix-nav-link">Movies</Nav.Link>
                        <Nav.Link href="#" className="netflix-nav-link">New & Popular</Nav.Link>
                        <Nav.Link href="#" className="netflix-nav-link">My List</Nav.Link>
                    </Nav>
                </Navbar.Collapse>

            </Container>
        </Navbar>
    )
}

export default NaavBar