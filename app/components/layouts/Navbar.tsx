import Link from 'next/link'


function Navbar() {
  return (
    <nav className='flex items-center bg-blue-500 text-xl py-3 px-10 text-white justify-between'>
      <h2>logo</h2>
      <ul className='flex items-center gap-5'>
        <li>
          <Link href={"/"}>
            Asosiy
          </Link>

          <Link href={"/basket"}>
            Savatcha
          </Link>
          <Link href={"/login"}>
            Login
          </Link>

          {/* <Link href={"/"}>
      Bascket
      </Link> */}
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
