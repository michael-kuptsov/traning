export { renderUsers };
function renderUsers(users, container) {
  users.forEach(element => {
    const listItem = document.createElement("p");
    listItem.textContent = `${element.name} (${element.age})`;
    container.appendChild(listItem);
  });
}
