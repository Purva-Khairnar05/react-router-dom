import Navbar from "./Navbar";
import { House } from 'lucide-react';

function Home() {
  return (
    <div>
<Navbar active={"home"}/>
      <h1>Homepage <House size={"100px"} style={{color: "red"}}/>
</h1>

    </div>
  );
}

export default Home;