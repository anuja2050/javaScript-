const users=[
       
  {
    Name: "ANUJA VYAVAHARE",
    Pic: "https://randomuser.me/api/portraits/women/65.jpg",
    Bio: "Definitely getting in line with everything I want in life."
  },
  {
    Name: "RAHUL SHINDE",
    Pic: "https://randomuser.me/api/portraits/men/22.jpg",
    Bio: "Focused on growth and always up for a challenge."
  },
  {
    Name: "PRIYA KADAM",
    Pic: "https://randomuser.me/api/portraits/women/45.jpg",
    Bio: "Chasing dreams and learning every day."
  },
  {
    Name: "OMKAR JADHAV",
    Pic: "https://randomuser.me/api/portraits/men/55.jpg",
    Bio: "Turning coffee into code and goals into reality."
  },
  {
    Name: "SNEHA GAVHANE",
    Pic: "https://randomuser.me/api/portraits/women/12.jpg",
    Bio: "Passionate learner on a journey to create impact."
  },
  {
    Name: "NIKHIL PATIL",
    Pic: "https://randomuser.me/api/portraits/men/40.jpg",
    Bio: "Tech geek with a vision for the future."
  },
  {
    Name: "RESHMA KOLHE",
    Pic: "https://randomuser.me/api/portraits/women/30.jpg",
    Bio: "Believer in consistency, effort, and good vibes."
  },
  {
    Name: "AMIT DESHMUKH",
    Pic: "https://randomuser.me/api/portraits/men/18.jpg",
    Bio: "Exploring one possibility at a time, with purpose."
  }
];

//1.show all users
function showAllUsers(arr){
   
// Loop through users and create cards
arr.forEach(function(user) {
  // Card
  const card = document.createElement('div');
  card.classList.add('card');

  // Image
  const img = document.createElement('img');
  img.src = user.Pic;
  img.alt = user.Name;
  img.classList.add('bg-ing');

  // Blurred layer
  const blurredLayer = document.createElement('div');
  blurredLayer.style.backgroundImage=user.Pic;
  blurredLayer.classList.add('blurred-layer');

  // Content container
  const content = document.createElement('div');
  content.classList.add('content');

  // Heading (name)
  const h3 = document.createElement('h3');
  h3.textContent = user.Name;

  // Paragraph (bio)
  const p = document.createElement('p');
  p.textContent = user.Bio;

  // Append name and bio to content
  content.appendChild(h3);
  content.appendChild(p);

  // Append all to card
  card.appendChild(img);
  card.appendChild(blurredLayer);
  card.appendChild(content);

  // Append card to container
  document.querySelector(".cards").appendChild(card);
});
}
showAllUsers(users);
//filter or find perticular uses
let inp=document.querySelector(".inp");

inp.addEventListener("input",function(){
 let foundUser= users.filter((user)=>
  {
    return user.Name.toLowerCase().startsWith(inp.value);
  });
  document.querySelector(".cards").innerHTML="";
showAllUsers(foundUser); 
});








    

