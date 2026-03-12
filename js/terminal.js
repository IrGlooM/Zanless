/**
 * DIGITAL CODING SOLUTIONS — terminal.js
 * Handles the typing terminal animation on the hero section.
 */

(function () {
  'use strict';

  /* ─── FULL CODE CONTENT ─── */
  var CODE_LINES = [
    { text: '<?php',                                  cls: 'orange' },
    { text: '',                                       cls: 'white' },
    { text: 'class WebsiteService {',                cls: 'blue' },
    { text: '',                                       cls: 'white' },
    { text: '    private $services = [];',            cls: 'white' },
    { text: '',                                       cls: 'white' },
    { text: '    public function __construct() {',    cls: 'blue' },
    { text: '        $this->services = [',           cls: 'white' },
    { text: '            "Website Development",',    cls: 'green' },
    { text: '            "Web Application System",', cls: 'green' },
    { text: '            "Landing Page Design",',    cls: 'green' },
    { text: '            "Website Maintenance"',     cls: 'green' },
    { text: '        ];',                            cls: 'white' },
    { text: '    }',                                  cls: 'blue' },
    { text: '',                                       cls: 'white' },
    { text: '    public function showServices() {',  cls: 'blue' },
    { text: '        echo "Our Coding Services:\\n";',cls: 'green' },
    { text: '        foreach ($this->services as $s) {', cls: 'purple' },
    { text: '            echo "- " . $s . "\\n";',   cls: 'green' },
    { text: '        }',                              cls: 'purple' },
    { text: '    }',                                  cls: 'blue' },
    { text: '}',                                      cls: 'blue' },
    { text: '',                                       cls: 'white' },
    { text: '$company = new WebsiteService();',       cls: 'white' },
    { text: '$company->showServices();',              cls: 'yellow' },
    { text: '',                                       cls: 'white' },
    { text: 'function connectDatabase() {',          cls: 'blue' },
    { text: '    $host = "localhost";',               cls: 'white' },
    { text: '    $user = "root";',                    cls: 'white' },
    { text: '    $password = "";',                    cls: 'white' },
    { text: '    $database = "digital_coding";',      cls: 'white' },
    { text: '',                                       cls: 'white' },
    { text: '    $conn = new mysqli($host,$user,$password,$database);', cls: 'white' },
    { text: '',                                       cls: 'white' },
    { text: '    if ($conn->connect_error) {',        cls: 'purple' },
    { text: '        die("Connection failed: " . $conn->connect_error);', cls: 'green' },
    { text: '    }',                                  cls: 'purple' },
    { text: '    echo "Database Connected!\\n";',     cls: 'green' },
    { text: '}',                                      cls: 'blue' },
    { text: '',                                       cls: 'white' },
    { text: 'connectDatabase();',                     cls: 'yellow' },
    { text: '?>',                                     cls: 'orange' },
    { text: '',                                       cls: 'white' },
    { text: '// --- JavaScript Section --- //',       cls: 'grey' },
    { text: '',                                       cls: 'white' },
    { text: 'document.addEventListener("DOMContentLoaded", function(){', cls: 'blue' },
    { text: '',                                       cls: 'white' },
    { text: '    const services = [',                cls: 'white' },
    { text: '        "Website Development",',        cls: 'green' },
    { text: '        "Web Application",',            cls: 'green' },
    { text: '        "Landing Page Design",',        cls: 'green' },
    { text: '        "System Dashboard",',           cls: 'green' },
    { text: '        "Automation Tools"',            cls: 'green' },
    { text: '    ];',                                cls: 'white' },
    { text: '',                                       cls: 'white' },
    { text: '    function displayServices() {',       cls: 'blue' },
    { text: '        const list = document.createElement("ul");', cls: 'white' },
    { text: '        services.forEach(function(svc){', cls: 'purple' },
    { text: '            let item = document.createElement("li");', cls: 'white' },
    { text: '            item.textContent = svc;',   cls: 'white' },
    { text: '            list.appendChild(item);',   cls: 'white' },
    { text: '        });',                            cls: 'purple' },
    { text: '        document.body.appendChild(list);', cls: 'white' },
    { text: '    }',                                  cls: 'blue' },
    { text: '',                                       cls: 'white' },
    { text: '    function animateText() {',           cls: 'blue' },
    { text: '        const text = "Loading Digital Coding Solutions...";', cls: 'green' },
    { text: '        let index = 0;',                cls: 'white' },
    { text: '        const interval = setInterval(function(){', cls: 'purple' },
    { text: '            document.querySelector("#terminal").textContent', cls: 'white' },
    { text: '                += text[index++];',     cls: 'white' },
    { text: '            if(index >= text.length) clearInterval(interval);', cls: 'white' },
    { text: '        }, 50);',                       cls: 'purple' },
    { text: '    }',                                  cls: 'blue' },
    { text: '',                                       cls: 'white' },
    { text: '    displayServices();',                cls: 'yellow' },
    { text: '    animateText();',                    cls: 'yellow' },
    { text: '});',                                    cls: 'blue' },
  ];

  var CLASS_MAP = {
    green:  't-green-text',
    blue:   't-blue-text',
    purple: 't-purple-text',
    orange: 't-orange-text',
    white:  't-white-text',
    grey:   't-grey-text',
    yellow: 't-yellow-text',
  };

  function initTerminal() {
    var body = document.getElementById('terminalBody');
    var cursorEl = document.getElementById('terminalCursor');
    if (!body) return;

    var lineIndex = 0;
    var charIndex = 0;
    var currentEl = null;

    function tick() {
      if (lineIndex >= CODE_LINES.length) {
        // Loop: restart after pause
        setTimeout(function () {
          body.innerHTML = '';
          if (cursorEl) body.appendChild(cursorEl);
          lineIndex = 0; charIndex = 0; currentEl = null;
          tick();
        }, 3000);
        return;
      }

      var line = CODE_LINES[lineIndex];

      // Create new line element if needed
      if (charIndex === 0) {
        currentEl = document.createElement('div');
        currentEl.className = 't-line ' + (CLASS_MAP[line.cls] || 't-white-text');
        // Insert before cursor
        if (cursorEl && cursorEl.parentNode === body) {
          body.insertBefore(currentEl, cursorEl);
        } else {
          body.appendChild(currentEl);
        }
      }

      if (line.text.length === 0) {
        // Empty line — advance immediately
        lineIndex++; charIndex = 0; currentEl = null;
        setTimeout(tick, 18);
        return;
      }

      // Type one character
      currentEl.textContent = line.text.substring(0, charIndex + 1);
      charIndex++;

      // Auto-scroll
      body.scrollTop = body.scrollHeight;

      if (charIndex >= line.text.length) {
        lineIndex++; charIndex = 0; currentEl = null;
        // Pause at end of line
        var delay = line.text.trim().endsWith('{') || line.text.trim().endsWith('}') ? 35 : 22;
        setTimeout(tick, delay);
      } else {
        // Speed: faster for spaces/symbols
        var ch = line.text[charIndex];
        var speed = (ch === ' ' || ch === ',' || ch === ';') ? 12 : 26;
        setTimeout(tick, speed);
      }
    }

    tick();
  }

  document.addEventListener('DOMContentLoaded', initTerminal);

})();
