import logo from '../../assets/logo.svg';
import './Header.css';

export function Header(props: { title: string }) {
    return (
        <header className="app-header">
            <img src={logo} alt="App Logo" className="app-logo" />
            <h1>{props.title}</h1>
        </header>
    )
};
