const messageArea=document.getElementById('messageArea');
const noteArea=document.getElementById('noteArea');

function classify(){
  noteArea.style.display='none';
  const name=document.getElementById('childName').value.trim();
  const age=Number(document.getElementById('ageMonths').value);
  const height=Number(document.getElementById('heightCm').value);
  const sex=document.getElementById('sex').value;
  const zInput=document.getElementById('zScore').value.trim();

  if(zInput===''){
    showNote('Silakan hitung z-score PB/TB menggunakan WHO Anthro atau aplikasi resmi Kemenkes.');
    messageArea.style.display='none';
    return;
  }
  const z=Number(zInput);
  if(isNaN(z)){
    showNote('Z-score tidak valid');
    return;
  }

  let label='';
  if(z < -3) label='Sangat Pendek';
  else if(z < -2) label='Pendek';
  else label='Normal';

  messageArea.innerHTML = `<strong>Hasil:</strong> ${label}<br>Nama: ${name||'-'}<br>Usia: ${age} bln<br>Tinggi: ${height} cm<br>Z-score: ${z}`;
  messageArea.style.display='block';
}

function showNote(t){
  noteArea.textContent=t;
  noteArea.style.display='block';
}

function resetForm(){
  document.getElementById('childName').value='';
  document.getElementById('sex').value='male';
  document.getElementById('ageMonths').value=24;
  document.getElementById('heightCm').value=80;
  document.getElementById('zScore').value='';
  messageArea.style.display='none';
  noteArea.style.display='none';
}
