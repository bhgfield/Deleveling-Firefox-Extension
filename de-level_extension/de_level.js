// de_level.js
// By: Benjamin Greenfield, 9/16/2025


// Regular expression which should capture texts such as:
// "blankedy blank here,"
const regexs = [
    // "as a/an ..."
    /^[Aa]s an? .{1,15}[., ]/gi, 

    // "I'm ... a ..."
    /^[Ii]'?m.* an? .{1,15}[., ]/gi,

    /^[Ii] am an? /gi,

    // "... here"
    /^.{1,20} here[., ]/gi
];

// Lowest class of youtube comment containing text
const comment_class = 'yt-core-attributed-string yt-core-attributed-string--white-space-pre-wrap';


// Place tags around text that contains regexs
function delevel(comments) {
    // In each comment
    for (j=0; j<comments.length; j++) {
        // Check all our regex's
        for (i=0; i<regexs.length; i++) {
            let newText = comments[j].innerText.replace(regexs[i], "<span style='background: red;'>$&</span>");
            //let newText = comments[j].innerText.replace(regexs[i], '[[LEVELING DETECTED!]]');
            comments[j].innerText = newText;
        }
    }
}


// Function that should activate when new comments load....
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        // Check that mutation has added node
        if (mutation.addedNodes && mutation.addedNodes.length > 0) {
            for (i=0; i<mutation.addedNodes.length; i++) {
                const newNode = mutation.addedNodes[i];
                delevel(newNode.getElementsByClassName(comment_class));
            }
        }
        let comments = mutation.addedNodes.getElementsByClassName(comment_class);
    });
});

// Set to observe all children in document
observer.observe(document.body, { childList: true, subtree: true });

// Making sure to delevel any comments loaded onto page initially
setTimeout(delevel, 1000, document.body.getElementsByClassName(comment_class));