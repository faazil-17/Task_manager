import Card from 'react-bootstrap/Card'


export default function Home() {
return (
<Card className="shadow-sm">
<Card.Body>
<h1 className="mb-2">Welcome 👋</h1>
<p className="mb-0">This is a simple Task Manager with local authentication and localStorage persistence.</p>
</Card.Body>
</Card>
)
}