//TRang chủ của các page dành cho user bình thường
//Home, giới thiệu, sự kiện, danh sách phim, thông tin chi tiết của phim, trang đặt ghế
import {Outlet} from "react-router-dom";
const HomeTemplate = () => {
  return (
    <div>
       <h1>HomeTemplate</h1>
       <header>
        <p>Logo Header</p>
       </header>

       <div>
        <Outlet/>
       </div>
       
       <footer>
        <p>
            footer
        </p>
       </footer>
    </div>
  )
}

export default HomeTemplate;
