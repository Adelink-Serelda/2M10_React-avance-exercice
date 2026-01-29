import React, { useCallback, useContext } from "react";
import logo from "../logo.svg";
import { Link } from "react-router-dom";
import { Context } from "../context";
import classnames from "classnames";

// Chapitre 19, on supprime les props
function Header() {
  const { context, dispatch } = useContext(Context);

  const logout = useCallback(() => {
    dispatch({ type: "logout" });
  }, [dispatch]);

  /* Chapitre 10 : On déplace ce bout de code dans App
  const [user, setUser] = useState(""); */

  /*  useEffect(() => {
    setTimeout(() => setUser("Adeline"), 1000);
  }, []); */

  //Add chapitre 7
  /* Consitionnelle pour montrer le user en paramètre de la lambda
  const setUserFabien = useCallback(() => {
    if (user === "Adeline") {
      setUser("Fabien");
    }
  }, [user]); 
  Chapitre 8 > on repasse sur une fonction classique sans condition*/

  /* Chapitre 10 : On déplace ce bout de code dans App 
  const setUserFabien = useCallback(() => {
    setUser("Fabien");
  }, []);

  const setUserSerena = useCallback(() => {
    setUser("Serena");
  }, []); */

  //Avec Ternaire
  /* const login = user ? (
    <span>Bienvenue {user} !</span>
  ) : (
    <span>Connectez-vous</span>
  ); */

  // Avec if (Mais même bout de code)
  let login = "";
  // CH19 Avec le passage du setUser en context, ici les props sont remplacées par context
  /*   if (props.user) {
    login = <span>Bienvenue {props.user} !</span>;
  } else {
    login = (
      <div>
        <Link to="/login">Connectez-vous</Link>
        <br />
        ou&nbsp;
        <Link to="/register">Inscrivez-vous !</Link>
      </div>
    );
  } */
  // CH19

  if (context.user.name) {
    login = (
      <div>
        Bienvenue {context.user.name} !
        <button
          onClick={logout}
          className={classnames(
            "ms-5",
            context.theme === "dark"
              ? "btn btn-outline-dark"
              : "btn btn-outline-light"
          )}
        >
          Déconnexion
        </button>
      </div>
    );
  } else {
    login = (
      <div>
        <Link to="/login">Connectez-vous</Link>
        <br />
        ou&nbsp;
        <Link to="/register">Inscrivez-vous !</Link>
      </div>
    );
  }

  const switchTheme = useCallback(() => {
    dispatch({ type: "switchTheme" });
  }, [dispatch]);

  return (
    <div>
      <nav
        className={classnames(
          "navbar navbar-expand-md",
          context.theme === "light"
            ? "navbar-dark bg-dark"
            : "navbar-light bg-secondary"
        )}
      >
        <div className="container-fluid">
          <Link to="/" className="navbar-brand" href="#">
            <img
              src={logo}
              alt="Logo"
              width="30"
              height="24"
              className="d-inline-block align-text-top mt-1"
            />
            MOOC React
          </Link>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Users
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/counter" className="nav-link">
                Compteur
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/roles" className="nav-link">
                Rôles
              </Link>
            </li>
          </ul>
          <div className="navbar-text me-2">
            <div className="form-check form-switch">
              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                id="switchCheckDefault"
                onChange={switchTheme}
              />
              <label className="form-check-label" htmlFor="switchCheckDefault">
                {context.theme}
              </label>
            </div>
          </div>
          {/* <div className="navbar-text">Bienvenue {user} !</div> 
          Chapitre 8 >*/}
          <div className="navbar-text">{login}</div>
        </div>
      </nav>
      <div>
        {/* Chapitre 5 ----
        <button onClick={() => setUser("Fabien")}>Fabien</button>
        <button onClick={() => setUser("Serena")}>Serena</button> 
        Chapitre 7 -----*/}
        {/* Chapitre 10 : On bascule ce bout de code dans App
        <button onClick={setUserFabien}>Fabien</button>
        <button onClick={setUserSerena}>Serena</button> */}
      </div>
    </div>
  );
}
// Chapitre 19, passage du setUset en context, plus besoin de props
// Header.propTypes = {
//   user: PropTypes.string,
// };
export default Header;
