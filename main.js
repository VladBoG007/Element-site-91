function removeclass(){	
	allA = document.querySelectorAll('a');
	nava = document.querySelector('nav')
	// console.log(allA);
	for (var i = 0; i<=4; i++){
		if (allA[i].classList == 'active'){
			allA[i].classList.remove('active');
		}
	}
}