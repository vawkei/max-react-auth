import classes from "./MainNavigation.module.css"
import { useContext } from "react";
import { Link } from "react-router-dom";

const MainNavigation = () => {

    // const authCtx = useContext();
    // const isLoggedIn = authCtx

    const logoutHandler = ()=>{

    };

    return ( 
        <header className={classes.header}>
            <Link to={"/"} className={classes.logo}>
                <div>React Auth</div>
            </Link>
            <nav>
                <ul>
                    <li>
                        <Link to={"/auth"}>Login</Link>
                    </li>
                    <li>
                        <Link to={"/profile"}>Profile</Link>
                    </li>
                    <li>
                        <Link onClick={logoutHandler}>Logout</Link>
                    </li>
                </ul>
            </nav>
        </header>
     );
}
 
export default MainNavigation;