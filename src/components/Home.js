// renders home page

export default function Home(props) {
  return (
    <div>
      <h1>Welcome</h1>
      <img
        id='Home_logo'
        src={'/images/logo.png'}
        alt='Wallace Construction Logo'
        style={{ width: '100px' }}
      />
    </div>
  );
}
