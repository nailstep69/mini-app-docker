export default function Home() {
    const name = localStorage.getItem("username");

    return (
        <div className="container">
            <h2>Welcome</h2>
            <h1 style={{ textAlign: "center" }}>{name}</h1>
        </div>
    );
}