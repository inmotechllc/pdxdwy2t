import './framer/styles.css'

import HomeLoginFramerComponent from './framer/home-login'

export default function App() {
  return (
    <div className='flex flex-col items-center gap-3 bg-[rgb(249,_250,_251)]'>
      <HomeLoginFramerComponent.Responsive/>
    </div>
  );
};