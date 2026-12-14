(function() {
	'use strict';
	angular.module('pwi.htsamplesummary')
		.factory('HTSampleGetByTermKeyAPI', HTSampleGetByTermKeyAPIResource)
		;

	//
	function HTSampleGetByTermKeyAPIResource($resource, JAVA_API_URL) {
		return $resource(JAVA_API_URL + 'htsample/getHTSamplesByTermKey', {}, {
			'search': { method: 'GET', isArray: false }
		});
	}

})();

