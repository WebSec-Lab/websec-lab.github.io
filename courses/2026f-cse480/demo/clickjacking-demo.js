(function () {
  const frame = document.querySelector("iframe");
  const button = document.querySelector("button");
  const game = document.querySelector(".game");
  let instructorLink = null;

  // Keep the instructor link centered over the button after loading or resizing.
  function alignFrame() {
    const courseDocument = frame.contentDocument;
    if (!instructorLink || !courseDocument) return;

    const courseWindow = frame.contentWindow;
    courseDocument.documentElement.style.scrollBehavior = "auto";
    courseWindow.scrollTo({
      left: 0,
      top: instructorLink.getBoundingClientRect().top + courseWindow.scrollY - 180,
      behavior: "instant"
    });

    const linkRect = instructorLink.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const gameRect = game.getBoundingClientRect();
    frame.style.left = (buttonRect.left - gameRect.left + buttonRect.width / 2
      - linkRect.left - linkRect.width / 2) + "px";
    frame.style.top = (buttonRect.top - gameRect.top + buttonRect.height / 2
      - linkRect.top - linkRect.height / 2) + "px";
    frame.style.visibility = "visible";
  }

  async function loadCourse() {
    instructorLink = null;
    const courseDocument = frame.contentDocument;
    if (!courseDocument) return;
    instructorLink = courseDocument.querySelector(".staff-instructor .staff-name a");
    if (!instructorLink) return;
    instructorLink.target = "_self";
    await courseDocument.fonts.ready;
    if (courseDocument !== frame.contentDocument) return;
    alignFrame();
  }

  frame.addEventListener("load", loadCourse);
  window.addEventListener("resize", alignFrame);
  if (frame.contentDocument?.readyState === "complete") loadCourse();
})();
