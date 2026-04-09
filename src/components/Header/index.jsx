import userIcon from './user.jpg'
import logo from './images.png'
import styles from './Header.module.css'

function Header(props) {
    const {isLogin} = props;
//   if (isLogin) {
//     return <img src={userIcon} alt=''/>;
//     }
//     else {
//        return ( 
//     <>
//        <button>
//             Login
//         </button>
//         <button>
//             Register
//         </button>
//     </>
//        );
    
        return (
            <header className={styles.conteiner}>
                <img className={styles.logo} src={logo} alt=''/>
                {isLogin ? (
                <img className={styles.userImg} src={userIcon} alt=''/>) : 
                (<>
                    <button>Login</button>
                    <button>Register</button>
                </>)}
            </header>
        );
};

export default Header

