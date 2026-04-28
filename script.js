function loadContent(topic) {
  const content = document.getElementById("content");

  const data = {

    // HTML (10)
    "html-headings": `<h2>HTML Headings</h2><p>Used for titles (h1 to h6)</p><h1>Example Heading</h1>`,
    "html-paragraph": `<h2>Paragraph</h2><p>Defines text using &lt;p&gt;</p><p>This is a paragraph</p>`,
    "html-links": `<h2>Links</h2><a href="https://google.com" target="_blank">Visit Google</a>`,
    "html-images": `<h2>Images</h2><img src="https://via.placeholder.com/150">`,
    "html-lists": `<h2>Lists</h2><ul><li>Item 1</li><li>Item 2</li></ul>`,
    "html-tables": `<h2>Tables</h2><table border="1"><tr><th>Name</th></tr><tr><td>Chandu</td></tr></table>`,
    "html-forms": `<h2>Forms</h2><input placeholder="Enter name"><button>Submit</button>`,
    "html-input": `<h2>Input Types</h2><input type="text"><input type="password">`,
    "html-div": `<h2>Div & Span</h2><div style="background:lightblue;">Block Div</div><span style="color:red;">Inline Span</span>`,
    "html-semantic": `<h2>Semantic Tags</h2><p>header, footer, article, section</p>`,

    // CSS (10)
    "css-colors": `<h2>Colors</h2><p style="color:red;">Red Text</p>`,
    "css-selectors": `<h2>Selectors</h2><p>Used to target elements</p>`,
    "css-box": `<h2>Box Model</h2><div style="border:2px solid black;padding:10px;">Box</div>`,
    "css-margin": `<h2>Margin & Padding</h2><div style="margin:20px;padding:20px;border:1px solid;">Spacing Example</div>`,
    "css-display": `<h2>Display</h2><p>block, inline, flex</p>`,
    "css-position": `<h2>Position</h2><p>static, relative, absolute</p>`,
    "css-flexbox": `<h2>Flexbox</h2><div style="display:flex;"><div>1</div><div>2</div></div>`,
    "css-grid": `<h2>Grid</h2><div style="display:grid;grid-template-columns:1fr 1fr;"><div>A</div><div>B</div></div>`,
    "css-animation": `<h2>Animation</h2><p>Used for movement</p>`,
    "css-media": `<h2>Media Queries</h2><p>Responsive design</p>`,

    // JS (10)
    "js-variables": `<h2>Variables</h2><p>let x = 10;</p>`,
    "js-datatypes": `<h2>Data Types</h2><p>String, Number, Boolean</p>`,
    "js-operators": `<h2>Operators</h2><p>+, -, *, /</p>`,
    "js-conditions": `<h2>Conditions</h2><p>if, else</p>`,
    "js-loops": `<h2>Loops</h2><p>for, while</p>`,
    "js-functions": `<h2>Functions</h2><button onclick="alert('Hello')">Click</button>`,
    "js-arrays": `<h2>Arrays</h2><p>[1,2,3]</p>`,
    "js-objects": `<h2>Objects</h2><p>{name:'Chandu'}</p>`,
    "js-dom": `<h2>DOM</h2><p>Manipulate HTML</p>`,
    "js-events": `<h2>Events</h2><button onclick="alert('Event Triggered')">Click</button>`
  };

  content.innerHTML = data[topic];
}