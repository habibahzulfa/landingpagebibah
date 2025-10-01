$(document).ready(function(){
  console.log("Portafie Landing Page Loaded!");

  const text = "Portafile";
  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      $(".typewriter").append(text.charAt(i));
      i++;
      setTimeout(typeWriter, 150);
    }
  }
  typeWriter();
});
