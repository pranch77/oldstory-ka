// 1. Firebase 콘솔에서 발급받은 웹 앱 설정값을 아래 따옴표("") 안에 붙여 넣으세요.
const firebaseConfig = {
  apiKey: "AIzaSyBT2A7fc2yPTcOmtJ7fxIKUvEYVBBH-oo4",
  authDomain: "oldstory-ka.firebaseapp.com",
  databaseURL: "https://oldstory-ka-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "oldstory-ka",
  storageBucket: "oldstory-ka.firebasestorage.app",
  messagingSenderId: "608620716114",
  appId: "1:608620716114:web:2561c9a6919eaa8c793f8b"
};

// 2. 입력한 설정값으로 Firebase 앱을 시작(초기화)합니다.
firebase.initializeApp(firebaseConfig);

// 3. 다른 HTML 파일(index.html, join.html, present.html)에서 공통으로 쓸 데이터베이스 객체를 만듭니다.
const db = firebase.database();