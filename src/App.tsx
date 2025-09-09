import React from 'react'
import Header from './components/header/Header'
import Main from './components/main/Main'
import Footer from './components/footer/Footer'
import "./App.scss"
export default function App() {
  return (
    <div className='container'>
      <Header></Header>
      <Main></Main>
      <Footer></Footer>
      <div className="title">Quan li hoa don tien dien</div>
      <form action="">
        <h2>Nhap du lieu</h2>
        <input type="text" placeholder='Nhap ten chu ho' />
        <input type="text" placeholder='Gia tien' />
        <button>Them</button>
      

      </form>
      <table>Bang hien thi ket qua</table>
      <ul className='pagination'>
        <li>Phan phan trang</li>
      </ul>
    </div>
  )
}
