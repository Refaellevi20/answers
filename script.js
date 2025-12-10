const questions = [
    {
      title: "Qes 1",
      sections: [
        { name: "A", values: ["Fs = 80N", "μ = 0.25", "T2 = 100N"] },
        { name: "B", values: ["Px = 80N", "Py = 500N", "P = 506.359N", "α = 80.909°"] },
        { name: "D", values: ["Leftside → x = 0.18m", "Rightside → x = 0.82m"] } 
    ]
    },
    {
      title: "Qes 2",
      sections: [
        { name: "A", values: ["T1 = 30N", "N* = 40N", "T2 = 60N"] },
        { name: "B", values: ["T2 = 42.67N", "T1 = 23.33N", "a1 = 2/3", "a2 = 4/3"] },
        { name: "C", values: ["H = 2.122m"] }
      ]
    },
    {
      title: "Qes 3",
      sections: [
        { name: "A", values: ["α = 36.87°"] },
        { name: "B", values: ["X = 11.2s"] },
        { name: "C", values: ["V = 8√2"] },
        { name: "D", values: ["g = 10"] },
        { name: "E", values: ["4"] }
      ]
    },
    {
        title: "Qes 4",
        sections: [
          { name: "A", values: ["T1 = 100N", "T2 = 350N", "F = 350N"] },
          { name: "B", values: ["(1) F = 400N", "(2) Still 100N"] },
          { name: "C", values: ["(1) Answer role 2", "(2) 2.5 m/s²"] },
          { name: "D", values: ["a = 1.11111 m/s²"] }
        ]
      },
      {
        title: "Qes 5",
        sections: [
          { name: "A", values: ["Yes", "Yes radial (רדיאלית)"] },
          { name: "B", values: ["R = 0.9m", "N* = 16.66666667 (2/3)", "V = 2.79 m/s", "W = Ω = 3.1"] },
          { name: "C", values: ["M3 = 6.25kg"] },
          { name: "D", values: ["V = 2.6 m/s²", "W = Ω = 2.8867"] }
        ]
      }
  ];
  
  const buildingList = document.getElementById('building-list');
  
  questions.forEach(q => {
    const card = document.createElement('div');
    card.className = 'building-card';
  
    // Title
    const top = document.createElement('div');
    top.className = 'building-top';
    top.textContent = q.title;
    card.appendChild(top);
  
    // Floors / sections
    const body = document.createElement('div');
    body.className = 'building-body';
  
    q.sections.forEach(sec => {
      const floor = document.createElement('div');
      floor.className = 'floor';
  
      const floorName = document.createElement('div');
      floorName.className = 'floor-name';
      floorName.textContent = `Section ${sec.name}`;
      floor.appendChild(floorName);
  
      const floorWindows = document.createElement('div');
      floorWindows.className = 'floor-windows';
  
      sec.values.forEach(val => {
        const windowDiv = document.createElement('div');
        windowDiv.className = 'window';
        windowDiv.textContent = val;
        floorWindows.appendChild(windowDiv);
      });
  
      floor.appendChild(floorWindows);
      body.appendChild(floor);
    });
  
    card.appendChild(body);
    buildingList.appendChild(card);
  });
  