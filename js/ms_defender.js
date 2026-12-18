var ms_defenderTimestampToMoment = function(col, row){
    var cell = $('td:eq('+col+')', row)
    var checkin = parseInt(cell.text());
    if (checkin > 0){
        var date = new Date(checkin);
        cell.html('<span title="'+date+'">'+moment(date).fromNow()+'</span>');
    } else {
        cell.text("")
    }
}

var msDefenderHealthyFilter = function(col, d){
    if (d.search.value == 'ms_defender_healthy') {
        d.columns[col].search.value = '= 1';
        d.search.value = '';
    } else if (d.search.value == 'ms_defender_unhealthy') {
        d.columns[col].search.value = '= 0';
        d.search.value = '';
    }
}