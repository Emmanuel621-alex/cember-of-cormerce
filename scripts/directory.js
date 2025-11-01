const membersContainer = document.querySelector('#members');
const gridButton = document.querySelector('#grid');
const listButton = document.querySelector('#list');

const members = [
  { name: "BlueSky Tech", phone: "09012345678", address: "12 Allen Ave, Lagos", membership: "Gold" },
  { name: "Green Farm Foods", phone: "08076543210", address: "Main Street, Abuja", membership: "Silver" },
  { name: "Bright Solar Co.", phone: "09123456789", address: "Victoria Island, Lagos", membership: "Bronze" }
];

function displayMembers(view) {
  membersContainer.innerHTML = "";
  membersContainer.className = view;
  members.forEach(member => {
    const card = document.createElement('div');
    card.classList.add('member');
    card.innerHTML = `
      <h3>${member.name}</h3>
      <p>${member.address}</p>
      <p>${member.phone}</p>
      <p>Membership: ${member.membership}</p>
    `;
    membersContainer.appendChild(card);
  });
}

gridButton.addEventListener('click', () => displayMembers('grid'));
listButton.addEventListener('click', () => displayMembers('list'));
displayMembers('grid');
