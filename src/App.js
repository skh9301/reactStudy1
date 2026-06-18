/* eslint-disable */

import './App.css';
import { useState } from 'react';

function App() {
  let [글제목,setQA] = useState(['남자 코트 추천','파이썬독학','강남 우동 맛집','이동 우동 맛집']);
  let [따봉, 따봉변경] = useState(글제목.map(()=>0));
  let [modal, setModal] = useState(false);
  let [선택글, set선택글] = useState(null);

  function 따봉증가(i) {
    let copy = [...따봉];   // 깊은복사
    copy[i] += 1;          // i번째만 증가
    따봉변경(copy);        // 상태 업데이트
  }
  function 글수정(){
     let copy = [...글제목];
        copy[1] = '여자 코트 추천'
        setQA(copy);
  }

  return (   
    <div className="App">
      <div className="black-nav">
        <h4 >ReactBlog</h4>
      </div>
      <button onClick={글수정}>글수정</button>
      <button onClick={()=>{
        let sort = [...글제목].sort();
        setQA(sort)
      }}>가나다순정렬</button>
      <button onClick={()=> {
        setModal(!modal)
      }}>모달열기  </button>
      
      {
        글제목.map(function(a,i){
          return (
             <div className="list">
               <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h4 onClick={() => {
                    setModal(true);
                    set선택글({
                      title: a,
                      date: '2월 17일 발행',
                      content: '상세내용 블라블라'
                    });
                  }} style={{ margin: 0 }}>
                  {a}
                </h4>

                <span onClick={(e) => {
                  e.stopPropagation(); // 🔥 이게 핵심
                  따봉증가(i);
                }}>
                  👍 {따봉[i]}
                </span>
              </div>
               
               <p>2월 17일 발행</p>
            </div>
          )
        })
      }

      <input type='text'></input>

      
        {modal && <Modal color={'yellow'}data={선택글}  글수정={글수정} />}
      
      
    </div>
  );
}

  function Modal(props){
    return(
      <div className="modal" style={{background : props.color}}>
        <h4>제목 : {props.data?.title}</h4>
        <p>날짜 : {props.data?.date}</p>
        <p>상세내용 : {props.data?.content}</p>
        <button onClick={props.글수정}>글수정</button>
      </div>
    )
  }

export default App;
