// import NewsItem from './components/NewsItem';

// function App() {
//   const newsItem = {
//     title: 'Some news',
//     body: 'About this news',
//   };
//   return <NewsItem news = {newsItem} />;
// }

// export default App;

////////////////////////////////////////

// function App () {
//   const isLogin1 = {
//     isLogin: false,
//     photo: 'https://i.pinimg.com/1200x/10/16/34/1016349b217c12bcec5c59d980aae075.jpg',
//    };
//   return <Header user = {isLogin1}/>;
// };

// function Header (props){

//   const {photo, isLogin} = props.user;

//   return (
//     <h2>
//         {isLogin ? (<img src={photo}/>) : (<button>Login</button>)}
//     </h2>
//   );
// };

// export default App

//////////////////////////

import './App.css';
import Header from './components/Header/index.jsx'

function App (){
  const isLogin = true;
  return <Header isLogin = {isLogin}/>;
}

export default App;

