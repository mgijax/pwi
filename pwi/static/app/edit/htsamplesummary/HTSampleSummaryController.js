(function() {
	'use strict';
	angular.module('pwi.htsamplesummary').controller('HTSampleSummaryController', HTSampleSummaryController);

	function HTSampleSummaryController(
			// angular tools
			$document,
			$filter,
			$http,  
			$q,
			$scope, 
			$timeout,
			$window, 
			// utilities
                        NoteTagConverter,
			UrlParser,
			// resource APIs
                        HTSampleGetByTermKeyAPI,
			// config
			JAVA_API_URL,
			USERNAME
	) {
		// Set page scope from parent scope, and expose the vm mapping
		var pageScope = $scope.$parent;
		$scope.USERNAME = USERNAME;

                // make utility functions available in scope
		$scope.ntc = NoteTagConverter

		var vm = $scope.vm = {};

                // default booleans for page functionality
		vm.hideApiDomain = true;       // JSON package
		vm.hideVmData = true;          // JSON package + other vm objects
                vm.hideErrorContents = true;	// display error message

                vm.loading = false;
		vm.total_count = 0;
                vm.page_size = 250

                vm.resultsMax = 1000
                vm.resultsTruncated = false

		// api/json input/output
		vm.apiDomain = {};
                $scope.vmd = vm.apiDomain

		// Initializes the needed page values 
                this.$onInit = function () { 
			var args = UrlParser.parseSearchString()
                        if ('key' in args) {
			    var search = args['search']
			    var key = args['key']
			    var term = args['term']
                            vm.loading=true
			    vm.downloadUrl = JAVA_API_URL + 'htsample/downloadHTSamplesByTermKey?search=' + search + '&' + 'key=' + key
			    if (term){
				vm.youSearchForString = $scope.youSearchedFor([['CellType',term]])
			    } else {
				vm.youSearchForString = $scope.youSearchedFor([['CellTypeKey',key]])
			    }
			    
                            this.service = HTSampleGetByTermKeyAPI
                            this.serviceArg = {search,key,term}
                            // load the first page
                            $scope.pageAction(1, vm.page_size)
                        } else {
                            throw "No argument. Please specify jnum."
                        }
                };

                $scope.pageAction = (pageFirstRow, pageNRows) => {
                    this.serviceArg.offset = pageFirstRow - 1
                    this.serviceArg.limit = pageNRows
                    this.doSummary ()
                }

                this.doSummary = function () {
                    vm.loading=true
                    this.service.search(this.serviceArg, function (results) {
                        prepareForDisplay(results)
                        vm.loading=false
                        vm.total_count = results.total_count
			vm.offset = results.offset
			vm.limit = results.limit
			$scope.restoreScrollPosition(1)
                    }, function (err) {
                        pageScope.handleError(vm, "API ERROR: Get HT samples by " +search + " " + key + ": " + err);
                    })
                }

                function prepareForDisplay (results) {
		    const ntc = NoteTagConverter
                    results.items.forEach(s => {
		        s.note = s.note === null ? "" : s.note
                    })
                    vm.apiDomain.htSamples = results.items
                }

        }
})();

