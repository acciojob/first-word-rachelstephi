function firstWord(s) {
	if (!s) return "";

 str = s.trim();

  const index = s.indexOf(" ");

  if (index === -1) {
    return s;
  }

  return s.slice(0, index);
}



const s = prompt("Enter String:");
alert(firstWord(s));
