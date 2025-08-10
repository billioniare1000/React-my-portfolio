import { useState } from "react";
import "./main.css";
import { myprojects } from "./myproject";

const Main = () => {
  const [active, setactive] = useState("all");
  const [arr, setArr] = useState(myprojects)
  const handelfun = (buttonvar) => {  
      setactive(buttonvar);
               const newarr = myprojects.filter((item) => {  
                const fil = item.catogry.filter((myitem) => {  
                  return myitem === buttonvar
                 })
              return fil[0] === buttonvar
             })
             setArr(newarr)
   }
  return (
    <main className="flex">
      <section className="flex  left-section">
        <button
          onClick={() => {
            setactive("all");
            setArr(myprojects)
            
          }}
          className={active === "all" ? "active" : null}
        >
          all projects
        </button>
        <button
          onClick={() => {
         handelfun("css")
          }}
          className={active === "css" ? "active" : null}
        >
          HTML & CSS
        </button>
        <button
          onClick={() => {
          handelfun("js")
          }}
          className={active === "js" ? "active" : null}
        >
          JavaScript
        </button>
        <button
          onClick={() => {
            handelfun("react")

          }}
          className={active === "react" ? "active" : null}
        >
          React & MUI
        </button>
        <button
          onClick={() => {
          handelfun("node")
          }}
          className={active === "node" ? "active" : null}
        >
          Node & Express
        </button>
      </section>

      <section className=" flex right-section">
        {arr.map((item) => {
          return (
            <article key={item.imgpath} className="  card">
              <img width={266} src={item.imgpath} alt="" />

              <div style={{ width: "266px" }} className="box">
                <h1 className="title">{item.projecttittle}</h1>
                <p className="sub-title">
                  Lorem ipsum dolor sit amet consectetur elit adipisicing . Ex
                  tempore dolor in, accusantium laudantium accusamus.
                </p>

                <div className="flex icons">
                  <div style={{ gap: "11px" }} className="flex">
                    <div className="icon-link"></div>
                    <div className="icon-github"></div>
                  </div>

                  <a className="link flex" href="">
                    more
                    <span
                      style={{ alignSelf: "end" }}
                      className="icon-arrow-right"
                    ></span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
};

export default Main;
