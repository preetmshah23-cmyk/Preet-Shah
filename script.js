const config={
  title:"Hey Cutie",
  question:"Will you be my Valentine?",
  hint:"“No” seems a bit shy 🙂",
  yesResultTitle:"Yayyyyy! 🥰",
  yesResultMsg:"You just made my day. See you soon 💐",
  fromName:"Your Name",
};

title.textContent=config.title;
question.textContent=config.question;
hint.textContent=config.hint;
resultTitle.textContent=config.yesResultTitle;
resultMsg.textContent=config.yesResultMsg;
fromName.textContent=config.fromName;

let scale=1;

yesBtn.onclick=()=>{
  buttons.style.display="none";
  hint.style.display="none";
  result.style.display="block";
};

noBtn.onclick=()=>{
  scale+=0.15;
  yesBtn.style.transform=`scale(${scale})`;
  hint.textContent="Come on 😄";
};
