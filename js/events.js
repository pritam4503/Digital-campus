document.addEventListener("DOMContentLoaded", () => {
  const events = [
    {id:1,name:"Tech Innovation Hackathon",category:"Hackathon",date:"15 January 2027",day:"15",month:"Jan",status:"Upcoming",registration:"Registration Open",description:"Put your creativity and technical knowledge to the test in an exciting hackathon. Work in teams, identify real-world problems and develop innovative technology-based solutions. This event encourages collaboration, critical thinking and practical problem-solving.",highlights:["Team-based participation.","Real-world problem solving.","Innovative project development.","Technical collaboration."],guidelines:"Participants should form teams as specified during registration. Bring a valid college identity card and ensure each project follows the announced rules and ethical use guidelines.",registrationInfo:"Submit the sample registration form for this event. Registration availability shown here is for demonstration purposes only."},
    {id:2,name:"CodeSprint – Programming Challenge",category:"Coding",date:"20 January 2027",day:"20",month:"Jan",status:"Upcoming",registration:"Registration Open",description:"Challenge your programming skills and logical thinking in a competitive coding environment. Solve interesting problems, improve your algorithmic knowledge and compete with fellow coding enthusiasts.",highlights:["Programming challenges.","Logical problem solving.","Algorithmic thinking.","Individual participation."],guidelines:"This is an individual competition. Participants should bring a charged laptop if required and follow the competition platform and conduct instructions.",registrationInfo:"Complete the sample form and select CodeSprint – Programming Challenge. This demonstration does not create an official entry."},
    {id:3,name:"Creative Web Design Challenge",category:"Web Designing",date:"25 January 2027",day:"25",month:"Jan",status:"Upcoming",registration:"Registration Open",description:"Showcase your creativity and frontend development skills by designing attractive, responsive and user-friendly websites. Participants will get an opportunity to transform ideas into engaging digital experiences using HTML, CSS and JavaScript.",highlights:["Website design challenge.","Creative UI/UX development.","Responsive web design.","Frontend development skills."],guidelines:"Participants may compete individually or as directed by organisers. Use permitted tools and assets, cite external resources, and submit only original work.",registrationInfo:"Select this event in the sample registration form. Registration is currently displayed as open for the frontend demonstration."},
    {id:4,name:"TechMind – Technical Quiz Competition",category:"Technical Quiz",date:"30 January 2027",day:"30",month:"Jan",status:"Upcoming",registration:"Registration Closed",description:"Test your technical knowledge and engineering fundamentals through an engaging quiz competition. Explore questions related to computer science, electronics, engineering concepts and emerging technologies.",highlights:["Technical knowledge assessment.","Engineering fundamentals.","Interactive quiz rounds.","Competitive learning."],guidelines:"Participants should report before the announced start time with college identification. Mobile phones and unauthorised reference materials may not be used during quiz rounds.",registrationInfo:"The demonstration registration status is closed. Review event details and select another open event."},
    {id:5,name:"Campus Gaming Championship",category:"Gaming",date:"05 February 2027",day:"05",month:"Feb",status:"Upcoming",registration:"Registration Open",description:"Experience the excitement of competitive gaming in an engaging campus environment. Participate, demonstrate your gaming skills and enjoy friendly competition with fellow students.",highlights:["Competitive gaming.","Student participation.","Team coordination.","Sportsmanship and entertainment."],guidelines:"Follow the announced game rules, schedule and venue instructions. Maintain fair play and respect competing students and organisers.",registrationInfo:"Choose this event in the sample registration form. Team name is optional unless the applicable event format requires teams."},
    {id:6,name:"Innovation & Project Exhibition",category:"Project Exhibition",date:"10 February 2027",day:"10",month:"Feb",status:"Upcoming",registration:"Registration Closed",description:"Explore innovative ideas and practical engineering projects developed by students. Participants can showcase their creativity, demonstrate working models and present technology-based solutions to real-world challenges.",highlights:["Student project demonstrations.","Innovative engineering solutions.","Practical learning.","Knowledge sharing and collaboration."],guidelines:"Teams should use safe, permitted equipment and bring project models, a brief explanation and required identification. Follow venue safety and setup instructions.",registrationInfo:"The demonstration registration status is closed. Consult event organisers for official updates."}
  ];

  const categories=["All Events","Hackathon","Coding","Web Designing","Technical Quiz","Gaming","Project Exhibition"];
  const categoryFilters=document.querySelector("#category-filters");
  const grid=document.querySelector("#events-grid");
  const search=document.querySelector("#event-search");
  const status=document.querySelector("#status-filter");
  const empty=document.querySelector("#empty-state");
  const eventsSection=document.querySelector("#events");
  const detail=document.querySelector("#event-detail");
  let activeCategory="All Events";

  categoryFilters.innerHTML=categories.map((category,index)=>`<button type="button" class="filter-pill ${index===0?"active":""}" data-category="${category}" aria-pressed="${index===0}">${category}</button>`).join("");

  const escapeHtml=(value)=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");

  const filteredEvents=()=>{
    const term=search.value.trim().toLowerCase();
    return events.filter(event=>{
      const categoryMatch=activeCategory==="All Events"||event.category===activeCategory;
      const statusMatch=status.value==="All Events"||status.value==="Upcoming"&&event.status==="Upcoming"||status.value===event.registration;
      return categoryMatch&&statusMatch&&(!term||event.name.toLowerCase().includes(term));
    });
  };

  const renderEvents=()=>{
    const filtered=filteredEvents();
    grid.innerHTML=filtered.map(event=>`
      <article class="event-card" data-event-id="${event.id}">
        <div class="event-card-top">
          <span class="event-category">${escapeHtml(event.category)}</span>
          <time class="event-date" datetime="${event.date}"><strong>${event.day}</strong><span>${event.month}</span></time>
        </div>
        <div class="event-card-body">
          <h3>${escapeHtml(event.name)}</h3>
          <p>${escapeHtml(event.description)}</p>
          <div class="event-card-actions">
            <button class="view-event" type="button" data-view-event="${event.id}">View Details →</button>
            <span class="registration-status ${event.registration==="Registration Closed"?"closed":""}">${event.registration}</span>
          </div>
        </div>
      </article>`).join("");
    empty.hidden=filtered.length!==0;
    grid.hidden=filtered.length===0;
  };

  const showDetail=(id)=>{
    const event=events.find(item=>item.id===Number(id));
    if(!event)return;
    document.querySelector("#detail-name").textContent=event.name;
    document.querySelector("#detail-category").textContent=event.category;
    document.querySelector("#detail-date").textContent=event.date;
    document.querySelector("#detail-status").textContent=event.status;
    document.querySelector("#detail-registration").textContent=event.registration;
    document.querySelector("#detail-description").textContent=event.description;
    document.querySelector("#detail-highlights").innerHTML=event.highlights.map(highlight=>`<li>${escapeHtml(highlight)}</li>`).join("");
    document.querySelector("#detail-guidelines").textContent=event.guidelines;
    document.querySelector("#detail-registration-info").textContent=event.registrationInfo;
    const register=document.querySelector("#detail-register");
    if(event.registration==="Registration Closed"){
      register.textContent="Registration Closed";
      register.setAttribute("aria-disabled","true");
    }else{
      register.textContent="Register Now";
      register.removeAttribute("aria-disabled");
    }
    eventsSection.hidden=true;
    detail.hidden=false;
    window.scrollTo({top:0,behavior:"smooth"});
  };

  categoryFilters.addEventListener("click",event=>{
    const button=event.target.closest("[data-category]");
    if(!button)return;
    activeCategory=button.dataset.category;
    categoryFilters.querySelectorAll("[data-category]").forEach(item=>{
      const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active));
    });
    renderEvents();
  });
  search.addEventListener("input",renderEvents);
  status.addEventListener("change",renderEvents);
  grid.addEventListener("click",event=>{
    const button=event.target.closest("[data-view-event]");
    const card=event.target.closest("[data-event-id]");
    if(button)showDetail(button.dataset.viewEvent);
    else if(card)showDetail(card.dataset.eventId);
  });
  document.querySelector("#back-to-events").addEventListener("click",()=>{
    detail.hidden=true;eventsSection.hidden=false;eventsSection.scrollIntoView({behavior:"smooth"});
  });

  const eventSelect=document.querySelector("#event-select");
  eventSelect.innerHTML='<option value="">Select event</option>'+events.map(event=>`<option value="${escapeHtml(event.name)}">${escapeHtml(event.name)}</option>`).join("");

  document.querySelector("#detail-register").addEventListener("click",(event)=>{
    const name=document.querySelector("#detail-name").textContent;
    const selectedEvent=events.find(item=>item.name===name);
    if(selectedEvent?.registration==="Registration Closed"){
      event.preventDefault();
      return;
    }
    if(selectedEvent){
      eventSelect.value=selectedEvent.name;
    }
  });

  document.querySelector("#registration-form").addEventListener("submit",event=>{
    event.preventDefault();
    const form=event.currentTarget;
    if(!form.checkValidity()){form.reportValidity();return;}
    document.querySelector("#registration-success").hidden=false;
    form.reset();
  });

  renderEvents();
});
