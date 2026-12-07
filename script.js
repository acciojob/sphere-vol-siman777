function volume_sphere() {
    const input=document.querySelector("#radius").value.trim();
	const r=Number(input);
	const v=document.querySelector("#volume");
	if(input==="" || r<0 || !Number.isFinite(r)) v.value="NaN";
	else {
			const newVolume=((4*Math.PI*r*r*r)/3).toFixed(4);
			v.value=newVolume;
		 }
	return false;
} 

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;
