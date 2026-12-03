'use strict';
/* Station maintenance field app. Talks directly to Supabase; access is enforced by row-level security. */
const SUPABASE_URL = 'https://ntvpfcbmcpdozqyxplpp.supabase.co';
const SUPABASE_KEY = 'sb_publishable_0tHdaIDlw-EJxwCQCuSu9w_e2hcOKDM'; // publishable key: safe to ship in a web page
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

/* ---------- Text (Greek / English) ---------- */
const TXT = {
  el: {
    app: 'Συντήρηση Σταθμών', back: 'Πίσω', save: 'Αποθήκευση', saving: 'Αποθήκευση…', cancel: 'Ακύρωση', saved: 'Αποθηκεύτηκε ✓',
    stations: 'Σταθμοί', searchPh: 'Αναζήτηση σταθμού ή σειριακού…', analysers: 'συσκευές', analyser: 'συσκευή',
    openAlarms: 'ανοιχτά προβλήματα', openAlarm: 'ανοιχτό πρόβλημα', toCheck: 'προς έλεγχο', noResults: 'Δεν βρέθηκε τίποτα.',
    serialsFound: 'Συσκευές με αυτό το σειριακό', addAnalyser: 'Προσθήκη αναλυτή / λοιπών συσκευών', noAnalysers: 'Δεν υπάρχουν συσκευές σε αυτόν τον σταθμό.',
    serial: 'Σειριακός αριθμός', noSerial: 'Χωρίς σειριακό', model: 'Μοντέλο', status: 'Κατάσταση', station: 'Σταθμός',
    since: 'Στον σταθμό από', purchase: 'Ημερομηνία αγοράς', notes: 'Σημειώσεις', notSet: '—',
    reportProblem: 'Αναφορά προβλήματος', logWork: 'Καταγραφή εργασίας', edit: 'Αλλαγή στοιχείων', move: 'Μεταφορά / αφαίρεση',
    checkTitle: 'Χρειάζεται έλεγχος', checkText: 'Ο σειριακός αριθμός ή η κατάσταση δεν έχουν επιβεβαιωθεί.', checkBtn: 'Έλεγχος και διόρθωση',
    problemOpen: 'Ανοιχτό πρόβλημα', fixBtn: 'Καταγραφή επισκευής', history: 'Ιστορικό', noHistory: 'Δεν υπάρχει ακόμα ιστορικό.',
    evAlarm: 'Πρόβλημα', evMaint: 'Εργασία', evIn: 'Τοποθετήθηκε στον σταθμό', evOut: 'Αφαιρέθηκε από τον σταθμό',
    found: 'Τι βρέθηκε', done: 'Τι έγινε', by: 'Από', cause: 'Αιτία', solution: 'Λύση', nextService: 'Επόμενη συντήρηση',
    st_unconfirmed: 'Προς έλεγχο', st_operational: 'Λειτουργεί', st_faulty: 'Βλάβη', st_under_repair: 'Σε επισκευή', st_spare: 'Εφεδρικός', st_retired: 'Αποσυρμένος',
    al_open: 'Ανοιχτό', al_investigating: 'Σε διερεύνηση', al_resolved: 'Λύθηκε',
    wt_repair: 'Επισκευή', wt_preventive: 'Προληπτική', wt_calibration: 'Βαθμονόμηση', wt_inspection: 'Έλεγχος',
    editTitle: 'Αλλαγή στοιχείων συσκευής', serialHelp: 'Όπως φαίνεται στην ετικέτα της συσκευής. Αν δεν έχει, αφήστε το κενό.',
    addTitle: 'Νέα συσκευή στον σταθμό', installedOn: 'Ημερομηνία τοποθέτησης',
    alarmTitle: 'Αναφορά προβλήματος', alarmMsg: 'Τι δείχνει η συσκευή / ποιο είναι το πρόβλημα;', alarmMsgPh: 'π.χ. Zero drift, χαμηλή ροή δείγματος…',
    alarmCode: 'Κωδικός σφάλματος', optional: 'προαιρετικό', alarmWhen: 'Πότε ξεκίνησε;', alarmMore: 'Περισσότερες λεπτομέρειες',
    markFaulty: 'Η συσκευή δεν λειτουργεί σωστά (σήμανση «Βλάβη»)',
    maintTitle: 'Καταγραφή εργασίας', forProblem: 'Για το πρόβλημα', workDate: 'Ημερομηνία εργασίας', workType: 'Είδος εργασίας',
    whatFound: 'Τι βρήκατε;', whatFoundPh: 'π.χ. βουλωμένο φίλτρο', whatDone: 'Τι κάνατε;', whatDonePh: 'π.χ. αλλαγή φίλτρου, βαθμονόμηση μηδενός',
    solved: 'Το πρόβλημα λύθηκε', worksNow: 'Η συσκευή λειτουργεί κανονικά τώρα', nextServiceQ: 'Επόμενη συντήρηση',
    moveTitle: 'Μεταφορά ή αφαίρεση συσκευής', moveWhere: 'Πού πηγαίνει;', toStorage: 'Εκτός σταθμού (αποθήκη / συνεργείο)', moveDate: 'Ημερομηνία',
    whyOut: 'Γιατί βγαίνει;', current: 'τρέχων',
    login: 'Σύνδεση', email: 'Email', password: 'Κωδικός', showPw: 'Εμφάνιση κωδικού', loginBtn: 'Είσοδος',
    noAccount: 'Δεν έχετε λογαριασμό; Δημιουργία', haveAccount: 'Έχετε ήδη λογαριασμό; Σύνδεση', forgot: 'Ξεχάσατε τον κωδικό;',
    signup: 'Νέος λογαριασμός', fullName: 'Ονοματεπώνυμο', pwHelp: 'Τουλάχιστον 8 χαρακτήρες.', signupBtn: 'Δημιουργία λογαριασμού',
    checkEmail: 'Σας στείλαμε email. Πατήστε τον σύνδεσμο μέσα στο email και μετά ζητήστε από τον διαχειριστή να εγκρίνει τον λογαριασμό σας.',
    resetTitle: 'Νέος κωδικός', resetSend: 'Αποστολή συνδέσμου', resetSent: 'Αν το email υπάρχει, θα λάβετε σύνδεσμο για νέο κωδικό.',
    newPw: 'Νέος κωδικός', pwChanged: 'Ο κωδικός άλλαξε.',
    pendingTitle: 'Αναμονή έγκρισης', pendingText: 'Ο λογαριασμός σας δημιουργήθηκε. Ο διαχειριστής πρέπει να τον εγκρίνει πριν τον χρησιμοποιήσετε.', refresh: 'Έλεγχος ξανά',
    logout: 'Αποσύνδεση', admin: 'Διαχείριση', home: 'Αρχική',
    team: 'Ομάδα', waiting: 'Περιμένουν έγκριση', approve: 'Έγκριση', reject: 'Απόρριψη', makeAdmin: 'Κάνε διαχειριστή', makeTech: 'Κάνε τεχνικό',
    deactivate: 'Απενεργοποίηση', activate: 'Ενεργοποίηση', inactive: 'ανενεργός', role_admin: 'Διαχειριστής', role_technician: 'Τεχνικός', you: 'εσείς',
    addStation: 'Νέος σταθμός', stationCode: 'Κωδικός σταθμού', stationName: 'Όνομα', stationLoc: 'Περιοχή', models: 'Τύποι και μοντέλα συσκευών',
    family: 'Οικογένεια', modelName: 'Όνομα μοντέλου', addModel: 'Νέο μοντέλο', confirmReject: 'Σίγουρα; Πατήστε ξανά για επιβεβαίωση.',
    errSerialDup: 'Αυτός ο σειριακός αριθμός υπάρχει ήδη σε άλλη συσκευή.', errRequired: 'Συμπληρώστε τα πεδία με αστερίσκο (*).',
    errLogin: 'Λάθος email ή κωδικός.', errNotConfirmed: 'Δεν έχετε επιβεβαιώσει το email σας. Ανοίξτε το email και πατήστε τον σύνδεσμο.',
    errNet: 'Δεν υπάρχει σύνδεση στο internet. Δοκιμάστε ξανά.', errGeneric: 'Κάτι πήγε στραβά', errPerm: 'Δεν έχετε δικαίωμα για αυτή την ενέργεια.',
    notFound: 'Δεν βρέθηκε.', nothingToCheck: 'Όλες οι συσκευές είναι ελεγμένες.',
    deviceType: 'Τύπος συσκευής', whichModel: 'Ποιο μοντέλο;', modelUnknown: 'Άγνωστο / δεν έχει οριστεί', deviceTypes: 'Τύποι συσκευών',
    addType: 'Νέος τύπος συσκευής', typeName: 'Όνομα τύπου', badgeLbl: 'Σύντομη ετικέτα', badgeHelp: 'Έως 8 χαρακτήρες. Εμφανίζεται στο σκούρο κουτάκι.', tb_device_types: 'τύπου συσκευής', serialOpt: 'Σειριακός αριθμός',
    docs: 'Εγχειρίδια', docsSub: 'Εγχειρίδια και έγγραφα για τις συσκευές. Πατήστε ένα για να ανοίξει.', general: 'Γενικά',
    uploadDoc: 'Ανέβασμα εγχειριδίου', docFile: 'Αρχείο', docFileHelp: 'PDF, φωτογραφία, Word ή Excel. Έως 50 MB.', docTitle: 'Τίτλος',
    docFor: 'Για ποια συσκευή;', docModel: 'Μόνο για συγκεκριμένο μοντέλο', allModels: 'Όλα τα μοντέλα', noDocs: 'Δεν υπάρχουν εγχειρίδια ακόμα.',
    docsForDevice: 'Εγχειρίδια', allDocs: 'Όλα τα εγχειρίδια', uploading: 'Ανέβασμα…', delete: 'Διαγραφή', tb_documents: 'εγχειριδίου',
    errFileSize: 'Το αρχείο είναι πάνω από 50 MB.', errFileType: 'Αυτός ο τύπος αρχείου δεν επιτρέπεται. Χρησιμοποιήστε PDF, φωτογραφία, Word ή Excel.',
    searchDocs: 'Αναζήτηση εγχειριδίου…',
    role_editor: 'Υπο-διαχειριστής', role_viewer: 'Επισκέπτης', approveEditor: 'Έγκριση ως Υπο-διαχειριστής', approveViewer: 'Έγκριση ως Επισκέπτης',
    roleHelp: 'Υπο-διαχειριστής: προσθέτει και αλλάζει τα πάντα, εκτός από την έγκριση μελών. Επισκέπτης: μόνο βλέπει.',
    viewOnly: 'Λειτουργία προβολής: μπορείτε να δείτε τα πάντα, αλλά όχι να κάνετε αλλαγές.',
    changes: 'Αλλαγές', changesSub: 'Ποιος άλλαξε τι. Οι πιο πρόσφατες πρώτες.', allPeople: 'Όλοι', noChanges: 'Δεν υπάρχουν αλλαγές ακόμα.', showMore: 'Περισσότερες',
    act_insert: 'Προσθήκη', act_update: 'Αλλαγή', act_delete: 'Διαγραφή',
    tb_instruments: 'συσκευής', tb_station_assignments: 'θέσης συσκευής', tb_alarm_incidents: 'προβλήματος', tb_maintenance_records: 'εργασίας', tb_stations: 'σταθμού',
    tb_instrument_models: 'μοντέλου', tb_team_members: 'μέλους ομάδας', tb_spare_parts: 'ανταλλακτικού', tb_part_installations: 'τοποθέτησης ανταλλακτικού',
    editStation: 'Αλλαγή στοιχείων σταθμού', editStationBtn: 'Αλλαγή ονόματος / περιοχής', roleLbl: 'Ρόλος', activeLbl: 'Ενεργός', yes: 'Ναι', no: 'Όχι',
    removedOnLbl: 'Αφαιρέθηκε', resolvedAtLbl: 'Λύθηκε', system: 'σύστημα',
    newStationTitle: 'Νέος σταθμός', codeHelp: 'Σύντομο όνομα, π.χ. MAM14. Αν το αφήσετε κενό, θα χρησιμοποιηθεί το όνομα.', errStationDup: 'Υπάρχει ήδη σταθμός με αυτόν τον κωδικό.',
    calibrations: 'Βαθμονομήσεις', calTitle: 'Βαθμονόμηση', calNew: 'Νέα βαθμονόμηση', calFromFile: 'Από αρχείο Word (.docx)',
    calFromFileHelp: 'Διαλέξτε το δελτίο βαθμονόμησης. Η φόρμα θα γεμίσει μόνη της. Ελέγξτε και πατήστε Αποθήκευση. Μπορείτε και να τη συμπληρώσετε με το χέρι.',
    readingFile: 'Διαβάζω το αρχείο…', calRead: 'Το αρχείο διαβάστηκε. Ελέγξτε τις τιμές και πατήστε Αποθήκευση.',
    calNotTemplate: 'Δεν μπόρεσα να διαβάσω αυτό το αρχείο. Πρέπει να είναι δελτίο βαθμονόμησης σε μορφή .docx. Συμπληρώστε τη φόρμα με το χέρι.',
    calStationGuess: 'Στο αρχείο γράφει σταθμός', calStationNotFound: 'Δεν βρέθηκε. Διαλέξτε σταθμό από τη λίστα.',
    calDate: 'Ημερομηνία μετρήσεων', calTech: 'Υπεύθυνος βαθμονόμησης', calClient: 'Πελάτης / Έργο', calLocation: 'Τοποθεσία',
    calReport: 'Σχετικό Service Report', calRemarks: 'Παρατηρήσεις', calValues: 'Τιμές', calSheet: 'Το αρχικό δελτίο', calSheetTitle: 'Δελτίο βαθμονόμησης',
    zero: 'Μηδέν (Zero)', span: 'Span', c_initial: 'Αρχική τιμή', c_final: 'Τελική τιμή', c_before: 'Μέτρηση πριν τη ρύθμιση', c_after: 'Μέτρηση μετά τη ρύθμιση', c_theoretical: 'Θεωρητική συγκέντρωση',
    reading: 'μέτρηση', value: 'τιμή', theoretical: 'θεωρητική',
    cylinders: 'Φιάλες αερίων', addCyl: 'Άλλη φιάλη', cylGas: 'Αέριο', cylBar: 'Πίεση (bar)', cylMeasured: 'μέτρηση', noCyl: 'Δεν έχουν καταγραφεί φιάλες.',
    lowCyl: 'φιάλη χαμηλή', lowCyls: 'φιάλες χαμηλές', cylLimit: 'Όριο χαμηλής πίεσης φιάλης (bar)', cylLimitHelp: 'Κάτω από αυτή την τιμή η φιάλη εμφανίζεται με κόκκινο.',
    noCals: 'Δεν υπάρχουν βαθμονομήσεις ακόμα.', notLinked: 'χωρίς συσκευή', errNumber: 'Κάποια τιμή δεν είναι αριθμός. Διορθώστε το κόκκινο πεδίο.',
    errNoValues: 'Συμπληρώστε τουλάχιστον μία τιμή ή φιάλη.', errCalDup: 'Υπάρχει ήδη βαθμονόμηση για αυτόν τον σταθμό αυτή την ημερομηνία.',
    tb_calibrations: 'βαθμονόμησης', tb_calibration_values: 'τιμής βαθμονόμησης', tb_calibration_cylinders: 'φιάλης', tb_app_settings: 'ρύθμισης'
  },
  en: {
    app: 'Station Maintenance', back: 'Back', save: 'Save', saving: 'Saving…', cancel: 'Cancel', saved: 'Saved ✓',
    stations: 'Stations', searchPh: 'Search station or serial number…', analysers: 'devices', analyser: 'device',
    openAlarms: 'open problems', openAlarm: 'open problem', toCheck: 'to check', noResults: 'Nothing found.',
    serialsFound: 'Devices with this serial', addAnalyser: 'Add analyser / other device', noAnalysers: 'No devices at this station.',
    serial: 'Serial number', noSerial: 'No serial', model: 'Model', status: 'Status', station: 'Station',
    since: 'At station since', purchase: 'Purchase date', notes: 'Notes', notSet: '—',
    reportProblem: 'Report a problem', logWork: 'Log work', edit: 'Edit details', move: 'Move / remove',
    checkTitle: 'Needs checking', checkText: 'The serial number or status has not been confirmed.', checkBtn: 'Check and correct',
    problemOpen: 'Open problem', fixBtn: 'Log the repair', history: 'History', noHistory: 'No history yet.',
    evAlarm: 'Problem', evMaint: 'Work', evIn: 'Installed at station', evOut: 'Removed from station',
    found: 'Found', done: 'Done', by: 'By', cause: 'Cause', solution: 'Solution', nextService: 'Next service',
    st_unconfirmed: 'To check', st_operational: 'Working', st_faulty: 'Faulty', st_under_repair: 'Under repair', st_spare: 'Spare', st_retired: 'Retired',
    al_open: 'Open', al_investigating: 'Investigating', al_resolved: 'Resolved',
    wt_repair: 'Repair', wt_preventive: 'Preventive', wt_calibration: 'Calibration', wt_inspection: 'Inspection',
    editTitle: 'Edit device', serialHelp: 'As shown on the device label. If it has none, leave it empty.',
    addTitle: 'New device at station', installedOn: 'Installation date',
    alarmTitle: 'Report a problem', alarmMsg: 'What does the device show / what is wrong?', alarmMsgPh: 'e.g. zero drift, low sample flow…',
    alarmCode: 'Error code', optional: 'optional', alarmWhen: 'When did it start?', alarmMore: 'More details',
    markFaulty: 'The device is not working properly (mark as “Faulty”)',
    maintTitle: 'Log work', forProblem: 'For the problem', workDate: 'Date of work', workType: 'Type of work',
    whatFound: 'What did you find?', whatFoundPh: 'e.g. clogged filter', whatDone: 'What did you do?', whatDonePh: 'e.g. replaced filter, zero calibration',
    solved: 'The problem is solved', worksNow: 'The device works normally now', nextServiceQ: 'Next service',
    moveTitle: 'Move or remove device', moveWhere: 'Where is it going?', toStorage: 'Out of station (storage / workshop)', moveDate: 'Date',
    whyOut: 'Why is it removed?', current: 'current',
    login: 'Sign in', email: 'Email', password: 'Password', showPw: 'Show password', loginBtn: 'Sign in',
    noAccount: 'No account? Create one', haveAccount: 'Already have an account? Sign in', forgot: 'Forgot password?',
    signup: 'New account', fullName: 'Full name', pwHelp: 'At least 8 characters.', signupBtn: 'Create account',
    checkEmail: 'We sent you an email. Tap the link in it, then ask the admin to approve your account.',
    resetTitle: 'New password', resetSend: 'Send link', resetSent: 'If the email exists, you will receive a link to set a new password.',
    newPw: 'New password', pwChanged: 'Password changed.',
    pendingTitle: 'Waiting for approval', pendingText: 'Your account was created. The admin must approve it before you can use the app.', refresh: 'Check again',
    logout: 'Sign out', admin: 'Admin', home: 'Home',
    team: 'Team', waiting: 'Waiting for approval', approve: 'Approve', reject: 'Reject', makeAdmin: 'Make admin', makeTech: 'Make technician',
    deactivate: 'Deactivate', activate: 'Activate', inactive: 'inactive', role_admin: 'Admin', role_technician: 'Technician', you: 'you',
    addStation: 'New station', stationCode: 'Station code', stationName: 'Name', stationLoc: 'Area', models: 'Device types and models',
    family: 'Family', modelName: 'Model name', addModel: 'New model', confirmReject: 'Are you sure? Tap again to confirm.',
    errSerialDup: 'This serial number already belongs to another device.', errRequired: 'Fill in the fields marked with an asterisk (*).',
    errLogin: 'Wrong email or password.', errNotConfirmed: 'Your email is not confirmed yet. Open the email and tap the link.',
    errNet: 'No internet connection. Please try again.', errGeneric: 'Something went wrong', errPerm: 'You are not allowed to do this.',
    notFound: 'Not found.', nothingToCheck: 'All devices are checked.',
    deviceType: 'Device type', whichModel: 'Which model?', modelUnknown: 'Unknown / not set', deviceTypes: 'Device types',
    addType: 'New device type', typeName: 'Type name', badgeLbl: 'Short label', badgeHelp: 'Up to 8 characters. Shown in the dark box.', tb_device_types: 'device type', serialOpt: 'Serial number',
    docs: 'Manuals', docsSub: 'Manuals and documents for the devices. Tap one to open it.', general: 'General',
    uploadDoc: 'Upload manual', docFile: 'File', docFileHelp: 'PDF, photo, Word or Excel. Up to 50 MB.', docTitle: 'Title',
    docFor: 'Which device is it for?', docModel: 'Only for a specific model', allModels: 'All models', noDocs: 'No manuals yet.',
    docsForDevice: 'Manuals', allDocs: 'All manuals', uploading: 'Uploading…', delete: 'Delete', tb_documents: 'manual',
    errFileSize: 'The file is larger than 50 MB.', errFileType: 'This file type is not allowed. Use PDF, photo, Word or Excel.',
    searchDocs: 'Search manuals…',
    role_editor: 'Sub-admin', role_viewer: 'Viewer', approveEditor: 'Approve as sub-admin', approveViewer: 'Approve as viewer',
    roleHelp: 'Sub-admin: adds and edits everything except approving members. Viewer: can only look.',
    viewOnly: 'View-only mode: you can see everything but cannot make changes.',
    changes: 'Changes', changesSub: 'Who changed what. Newest first.', allPeople: 'Everyone', noChanges: 'No changes yet.', showMore: 'Show more',
    act_insert: 'Added', act_update: 'Changed', act_delete: 'Deleted',
    tb_instruments: 'device', tb_station_assignments: 'device placement', tb_alarm_incidents: 'problem', tb_maintenance_records: 'work record', tb_stations: 'station',
    tb_instrument_models: 'model', tb_team_members: 'team member', tb_spare_parts: 'spare part', tb_part_installations: 'part installation',
    editStation: 'Edit station', editStationBtn: 'Rename / change area', roleLbl: 'Role', activeLbl: 'Active', yes: 'Yes', no: 'No',
    removedOnLbl: 'Removed', resolvedAtLbl: 'Resolved', system: 'system',
    newStationTitle: 'New station', codeHelp: 'Short name, e.g. MAM14. If left empty, the name is used.', errStationDup: 'A station with this code already exists.',
    calibrations: 'Calibrations', calTitle: 'Calibration', calNew: 'New calibration', calFromFile: 'From a Word file (.docx)',
    calFromFileHelp: 'Choose the calibration sheet. The form fills itself in. Check it and tap Save. You can also fill it in by hand.',
    readingFile: 'Reading the file…', calRead: 'The file was read. Check the values and tap Save.',
    calNotTemplate: 'Could not read this file. It must be a calibration sheet in .docx format. Fill in the form by hand.',
    calStationGuess: 'The file says station', calStationNotFound: 'Not found. Choose a station from the list.',
    calDate: 'Measurement date', calTech: 'Calibrated by', calClient: 'Client / Project', calLocation: 'Location',
    calReport: 'Related service report', calRemarks: 'Remarks', calValues: 'Values', calSheet: 'Original sheet', calSheetTitle: 'Calibration sheet',
    zero: 'Zero', span: 'Span', c_initial: 'Initial value', c_final: 'Final value', c_before: 'Measured before adjustment', c_after: 'Measured after adjustment', c_theoretical: 'Theoretical concentration',
    reading: 'measured', value: 'value', theoretical: 'theoretical',
    cylinders: 'Gas cylinders', addCyl: 'Another cylinder', cylGas: 'Gas', cylBar: 'Pressure (bar)', cylMeasured: 'measured', noCyl: 'No cylinders recorded.',
    lowCyl: 'cylinder low', lowCyls: 'cylinders low', cylLimit: 'Low cylinder pressure limit (bar)', cylLimitHelp: 'Below this value the cylinder is shown in red.',
    noCals: 'No calibrations yet.', notLinked: 'no device', errNumber: 'A value is not a number. Fix the red field.',
    errNoValues: 'Fill in at least one value or cylinder.', errCalDup: 'There is already a calibration for this station on this date.',
    tb_calibrations: 'calibration', tb_calibration_values: 'calibration value', tb_calibration_cylinders: 'cylinder', tb_app_settings: 'setting'
  }
};
let lang = 'el';
try { lang = localStorage.getItem('lang') || 'el'; } catch (e) {}
const t = k => (TXT[lang] && TXT[lang][k]) || TXT.el[k] || k;

/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const STATUSES = ['operational', 'faulty', 'under_repair', 'spare', 'retired', 'unconfirmed'];
const WORK = ['repair', 'preventive', 'calibration', 'inspection'];
let TYPES = [];   // device_types rows, loaded after sign-in
const typeOf = code => TYPES.find(x => x.code === code) || { code, name: code, badge: code, sort_order: 999 };
const typeSort = code => typeOf(code).sort_order;
const isGenericModel = m => !m || /unconfirmed|δεν έχει οριστεί/i.test(m.model_name || '');
const devName = m => typeOf(m.family).name;
const modelLabel = m => isGenericModel(m) ? t('modelUnknown') : m.model_name;
const badge = m => `<span class="fam">${esc(typeOf(m.family).badge)}</span>`;
async function loadTypes() { TYPES = await q(sb.from('device_types').select('*').order('sort_order')); }
const isPlaceholder = s => !s || /^x{3,}\d*$/i.test(s.trim());
const isFakeSerial = s => !!s && /^x{3,}\d*$/i.test(s.trim());   // the xxxxx29-style placeholders from the first import
const pad = n => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const nowLocal = () => { const d = new Date(); return `${today()}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const fmtDate = v => v ? new Date(v.length === 10 ? v + 'T12:00' : v).toLocaleDateString(lang === 'el' ? 'el-GR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : t('notSet');
const fmtTime = v => v ? new Date(v).toLocaleString(lang === 'el' ? 'el-GR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : t('notSet');
const chip = st => `<span class="chip s-${esc(st)}">${esc(t('st_' + st))}</span>`;
const serialText = s => isPlaceholder(s) ? `<span class="chip c-warn">${t('noSerial')}</span>` : esc(s);
const opt = (name, value, label, checked, type = 'radio') => `<label class="opt"><input type="${type}" name="${name}" value="${esc(value)}"${checked ? ' checked' : ''}><span>${esc(label)}</span></label>`;
const backLink = href => `<a class="back" href="${href}">← ${t('back')}</a>`;

function toast(msg, bad) {
  const el = $('#toast'); el.textContent = msg; el.className = 'toast' + (bad ? ' bad' : ''); el.hidden = false;
  clearTimeout(toast.h); toast.h = setTimeout(() => { el.hidden = true; }, bad ? 6000 : 2500);
}
function errText(e) {
  if (!e) return t('errGeneric');
  if (e.friendly) return e.message;
  if (!navigator.onLine || /fetch|network/i.test(e.message || '')) return t('errNet');
  if (e.code === '23505') return /serial/.test(e.message || '') ? t('errSerialDup') : /stations_code/.test(e.message || '') ? t('errStationDup') : t('errGeneric') + ': ' + e.message;
  if (e.code === '42501') return t('errPerm');
  return t('errGeneric') + (e.message ? ': ' + e.message : '');
}
async function q(promise) { const { data, error } = await promise; if (error) throw error; return data; }
function formErr(form, msg) {
  let box = form.querySelector('.err');
  if (!box) { box = document.createElement('div'); box.className = 'err'; box.setAttribute('role', 'alert'); form.prepend(box); }
  box.textContent = msg; box.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
/* Runs a save handler with a busy button and friendly errors. */
async function submitting(form, fn) {
  const btn = form.querySelector('button[type=submit]'); const label = btn.textContent;
  btn.disabled = true; btn.textContent = t('saving');
  try { await fn(); } catch (e) { console.error(e); formErr(form, errText(e)); btn.disabled = false; btn.textContent = label; }
}
const val = (form, name) => (form.elements[name]?.value ?? '').trim();

/* ---------- Session / current user ---------- */
let me = null;            // team_members row of the signed-in user
let recovering = false;   // true while the user is setting a new password from an email link
const canEdit = () => !!me && me.active && (me.role === 'admin' || me.role === 'editor');

async function loadMe() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { me = null; return; }
  const { data } = await sb.from('team_members').select('*').eq('user_id', session.user.id).maybeSingle();
  me = data || { user_id: session.user.id, active: false, full_name: session.user.email, email: session.user.email, role: 'technician' };
}

function renderMenu() {
  const btn = $('#menuBtn'), menu = $('#menu');
  btn.hidden = !me; menu.hidden = true;
  if (!me) return;
  menu.innerHTML = `<div class="who">${esc(me.full_name)} · ${esc(t('role_' + me.role))}</div>
    <a href="#">${t('home')}</a>${me.active ? `<a href="#docs">📚 ${t('docs')}</a><a href="#changes">${t('changes')}</a>` : ''}${canEdit() ? `<a href="#models">${t('models')}</a>` : ''}${me.role === 'admin' && me.active ? `<a href="#admin">${t('admin')}</a>` : ''}
    <button type="button" data-act="logout">${t('logout')}</button>`;
}
$('#menuBtn').onclick = () => { $('#menu').hidden = !$('#menu').hidden; };
$('#lang').onclick = () => {
  lang = lang === 'el' ? 'en' : 'el';
  try { localStorage.setItem('lang', lang); } catch (e) {}
  applyLang(); route();
};
function applyLang() {
  document.documentElement.lang = lang; $('#lang').textContent = lang === 'el' ? 'EN' : 'ΕΛ';
  $('#brand').textContent = t('app'); document.title = t('app'); renderMenu();
}
document.addEventListener('click', async e => {
  const a = e.target.closest('[data-act]'); if (!a) return;
  if (a.dataset.act === 'logout') { await sb.auth.signOut(); me = null; location.hash = ''; boot(); }
  if (a.dataset.act === 'refresh') boot();
});
document.addEventListener('click', e => { if (e.target.closest('#menu a')) $('#menu').hidden = true; });

/* ---------- Router ---------- */
const routes = [
  [/^$/, viewHome],
  [/^s\/([\w-]+)$/, viewStation],
  [/^s\/([\w-]+)\/add$/, viewAddInstrument],
  [/^i\/([\w-]+)$/, viewInstrument],
  [/^i\/([\w-]+)\/edit$/, viewEditInstrument],
  [/^i\/([\w-]+)\/alarm$/, viewAlarmForm],
  [/^i\/([\w-]+)\/work(?:\/([\w-]+))?$/, viewWorkForm],
  [/^i\/([\w-]+)\/move$/, viewMove],
  [/^new-station$/, viewNewStation],
  [/^s\/([\w-]+)\/edit$/, viewEditStation],
  [/^models$/, viewModels],
  [/^changes$/, viewChanges],
  [/^docs$/, viewDocs],
  [/^docs\/new(?:\/([\w-]+))?$/, viewUploadDoc],
  [/^cal\/new(?:\/([\w-]+))?$/, viewCalibrationForm],
  [/^c\/([\w-]+)$/, viewCalibration],
  [/^admin$/, viewAdmin]
];
// Screens that change data: viewers are sent back to the station list.
const EDIT_ROUTES = [/\/add$/, /\/edit$/, /\/alarm$/, /\/work/, /\/move$/, /^new-station$/, /^models$/, /^docs\/new/, /^cal\/new/];
async function route() {
  window.scrollTo(0, 0);
  if (recovering) return viewNewPassword();
  if (!me) return viewLogin();
  if (!me.active) return viewPending();
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  if (!canEdit() && EDIT_ROUTES.some(re => re.test(h))) { location.hash = ''; return; }
  for (const [re, fn] of routes) {
    const m = h.match(re);
    if (m) {
      app.innerHTML = '<p class="loading">…</p>';
      try { await fn(...m.slice(1)); } catch (e) { console.error(e); app.innerHTML = `${backLink('#')}<div class="err">${esc(errText(e))}</div>`; }
      return;
    }
  }
  location.hash = '';
}
window.addEventListener('hashchange', route);

/* ---------- Data ---------- */
// All analysers currently in a station, with model + station.
async function loadPlacements() {
  return q(sb.from('station_assignments')
    .select('id, station_id, installed_on, instrument:instruments(id, serial_number, status, model:instrument_models(id, family, model_name))')
    .is('removed_on', null));
}
async function loadOpenAlarms() {
  return q(sb.from('alarm_incidents').select('id, instrument_id').neq('status', 'resolved'));
}
const byFamily = (a, b) => typeSort(a.instrument.model.family) - typeSort(b.instrument.model.family);

/* ---------- Views: stations ---------- */
async function viewHome() {
  const [stations, placements, alarms, cyls] = await Promise.all([q(sb.from('stations').select('*').order('code')), loadPlacements(), loadOpenAlarms(), latestCylinders()]);
  const alarmSet = new Set(alarms.map(a => a.instrument_id));
  const per = id => placements.filter(p => p.station_id === id);
  const stationCard = s => {
    const ps = per(s.id), nA = ps.filter(p => alarmSet.has(p.instrument.id)).length, nC = ps.filter(p => p.instrument.status === 'unconfirmed' || isFakeSerial(p.instrument.serial_number)).length;
    const nL = cyls.filter(c => c.station_id === s.id && isLow(c.pressure_bar)).length;
    return `<a class="card" href="#s/${s.id}"><span class="main"><span class="t1">${esc(s.name)}</span>
      <span class="t2">${esc(s.location || '')} · ${ps.length} ${ps.length === 1 ? t('analyser') : t('analysers')}</span>
      ${nA || nC || nL ? `<span class="badges">${nA ? `<span class="chip c-alarm">⚠ ${nA} ${nA === 1 ? t('openAlarm') : t('openAlarms')}</span>` : ''}${nL ? `<span class="chip c-alarm">🛢 ${nL} ${nL === 1 ? t('lowCyl') : t('lowCyls')}</span>` : ''}${nC ? `<span class="chip c-warn">${nC} ${t('toCheck')}</span>` : ''}</span>` : ''}
      </span><span class="go">›</span></a>`;
  };
  app.innerHTML = `${canEdit() ? '' : `<div class="banner warn">${t('viewOnly')}</div>`}<h1>${t('stations')}</h1>
    <input class="search" id="search" type="search" placeholder="${esc(t('searchPh'))}" autocomplete="off">
    <div id="hits"></div><div class="list" id="slist"></div>
    ${canEdit() ? `<div class="actions"><a class="btn light wide" href="#new-station"><span class="ic">＋</span>${t('addStation')}</a></div>` : ''}`;
  const draw = () => {
    const s = $('#search').value.trim().toLowerCase();
    const st = stations.filter(x => !s || [x.code, x.name, x.location].some(v => (v || '').toLowerCase().includes(s)));
    $('#slist').innerHTML = st.map(stationCard).join('') || (s ? '' : `<p class="empty">${t('noResults')}</p>`);
    const hits = s.length >= 2 ? placements.filter(p => !isPlaceholder(p.instrument.serial_number) && p.instrument.serial_number.toLowerCase().includes(s)) : [];
    $('#hits').innerHTML = hits.length ? `<h2>${t('serialsFound')}</h2><div class="list" style="margin-bottom:20px">${hits.map(p => instCard(p, alarmSet, stations.find(x => x.id === p.station_id))).join('')}</div>`
      : (s && !st.length ? `<p class="empty">${t('noResults')}</p>` : '');
  };
  $('#search').oninput = draw; draw();
}
function instCard(p, alarmSet, station) {
  const i = p.instrument;
  return `<a class="card" href="#i/${i.id}">${badge(i.model)}<span class="main">
    <span class="t1">${esc(devName(i.model))}</span>
    <span class="t2">${serialText(i.serial_number)}${station ? ' · ' + esc(station.name) : ''}</span>
    <span class="badges">${chip(i.status)}${alarmSet.has(i.id) ? `<span class="chip c-alarm">⚠ ${t('openAlarm')}</span>` : ''}</span>
    </span><span class="go">›</span></a>`;
}
async function viewStation(id) {
  const [station, placements, alarms] = await Promise.all([q(sb.from('stations').select('*').eq('id', id).maybeSingle()), loadPlacements(), loadOpenAlarms()]);
  if (!station) { app.innerHTML = `${backLink('#')}<p class="empty">${t('notFound')}</p>`; return; }
  const alarmSet = new Set(alarms.map(a => a.instrument_id));
  const ps = placements.filter(p => p.station_id === id).sort(byFamily);
  app.innerHTML = `${backLink('#')}<h1>${esc(station.name)}</h1><p class="sub">${esc(station.location || '')}${station.code !== station.name ? ' · ' + esc(station.code) : ''}</p>
    <div class="list">${ps.map(p => instCard(p, alarmSet, null)).join('') || `<p class="empty">${t('noAnalysers')}</p>`}</div>
    ${canEdit() ? `<div class="actions"><a class="btn light wide" href="#s/${id}/add"><span class="ic">＋</span>${t('addAnalyser')}</a>
      <a class="btn light wide" href="#s/${id}/edit">✏️ ${t('editStationBtn')}</a></div>` : ''}
    ${await stationCalibrationSection(id)}`;
}

async function viewEditStation(id) {
  const st = await q(sb.from('stations').select('*').eq('id', id).maybeSingle());
  if (!st) { app.innerHTML = `${backLink('#')}<p class="empty">${t('notFound')}</p>`; return; }
  app.innerHTML = `${backLink('#s/' + id)}<h1>${t('editStation')}</h1>
    <form id="f" novalidate>
      <label class="f">${t('stationName')} *<input type="text" name="name" value="${esc(st.name)}" autocomplete="off"></label>
      <label class="f">${t('stationLoc')} <small>${t('optional')}</small><input type="text" name="location" value="${esc(st.location || '')}" autocomplete="off"></label>
      <label class="f">${t('stationCode')} *<input type="text" name="code" value="${esc(st.code)}" autocomplete="off" autocapitalize="characters"></label>
      <button class="btn green" type="submit">${t('save')}</button><a class="btn light" href="#s/${id}">${t('cancel')}</a>
    </form>`;
  $('#f').onsubmit = e => {
    e.preventDefault(); const f = e.target;
    if (!val(f, 'name') || !val(f, 'code')) return formErr(f, t('errRequired'));
    submitting(f, async () => {
      await q(sb.from('stations').update({ name: val(f, 'name'), code: val(f, 'code'), location: val(f, 'location') || null }).eq('id', id));
      toast(t('saved')); location.hash = 's/' + id;
    });
  };
}

async function viewModels() {
  const models = await q(sb.from('instrument_models').select('*'));
  await loadTypes();
  models.sort((a, b) => typeSort(a.family) - typeSort(b.family) || isGenericModel(a) - isGenericModel(b) || a.model_name.localeCompare(b.model_name));
  app.innerHTML = `${backLink('#')}<h1>${t('models')}</h1>
    <h2>${t('deviceTypes')}</h2>
    <div class="list">${TYPES.map(ty => `<form class="panel ty" data-code="${esc(ty.code)}" style="gap:8px" novalidate>
      <div class="row"><input type="text" name="badge" value="${esc(ty.badge)}" maxlength="8" style="width:7.5em;flex:none" aria-label="${t('badgeLbl')}">
      <input type="text" name="name" value="${esc(ty.name)}" class="grow" aria-label="${t('typeName')}"></div>
      <button class="small-btn blue" type="submit">${t('save')}</button></form>`).join('')}
      <form class="panel" id="newTy" style="gap:10px" novalidate><b>${t('addType')}</b>
        <label class="f">${t('typeName')} *<input type="text" name="name" autocomplete="off"></label>
        <label class="f">${t('badgeLbl')} *<small>${t('badgeHelp')}</small><input type="text" name="badge" maxlength="8" autocomplete="off"></label>
        <button class="btn" type="submit">＋ ${t('addType')}</button></form></div>
    <h2>${t('model')}</h2>
    <div class="list">${models.map(m => `<form class="panel md" data-id="${m.id}" style="gap:8px" novalidate>
      <div class="row">${badge(m)}<span class="grow" style="font-weight:600">${esc(devName(m))}</span></div>
      <input type="text" name="model_name" value="${isGenericModel(m) ? '' : esc(m.model_name)}" placeholder="${esc(t('modelUnknown'))}" aria-label="${t('modelName')}">
      <button class="small-btn blue" type="submit">${t('save')}</button></form>`).join('')}
      <form class="panel" id="newMd" style="gap:10px" novalidate><b>${t('addModel')}</b>
        <label class="f">${t('deviceType')} *<select name="family"><option value=""></option>${TYPES.map(ty => `<option value="${esc(ty.code)}">${esc(ty.name)}</option>`).join('')}</select></label>
        <label class="f">${t('modelName')} *<input type="text" name="model_name" autocomplete="off"></label>
        <button class="btn" type="submit">＋ ${t('addModel')}</button></form></div>`;
  app.querySelectorAll('form.ty').forEach(f => f.onsubmit = e => {
    e.preventDefault(); if (!val(f, 'name') || !val(f, 'badge')) return formErr(f, t('errRequired'));
    submitting(f, async () => { await q(sb.from('device_types').update({ name: val(f, 'name'), badge: val(f, 'badge') }).eq('code', f.dataset.code)); toast(t('saved')); viewModels(); });
  });
  $('#newTy').onsubmit = e => {
    e.preventDefault(); const f = e.target; if (!val(f, 'name') || !val(f, 'badge')) return formErr(f, t('errRequired'));
    submitting(f, async () => {
      const code = 'T' + Date.now().toString(36).toUpperCase();
      const sort = Math.max(0, ...TYPES.map(x => x.sort_order)) + 10;
      await q(sb.from('device_types').insert({ code, name: val(f, 'name'), badge: val(f, 'badge'), sort_order: sort }));
      await q(sb.from('instrument_models').insert({ family: code, manufacturer: null, model_name: '(δεν έχει οριστεί)' }));
      toast(t('saved')); viewModels();
    });
  };
  app.insertAdjacentHTML('beforeend', `<h2>🛢 ${t('cylinders')}</h2><form class="panel" id="cylLim" style="gap:8px" novalidate>
    <label class="f">${t('cylLimit')}<small>${t('cylLimitHelp')}</small><input type="text" inputmode="decimal" name="v" value="${esc(SETTINGS.cylinder_low_bar)}"></label>
    <button class="btn" type="submit">${t('save')}</button></form>`);
  $('#cylLim').onsubmit = e => {
    e.preventDefault(); const f = e.target, n = parseNum(val(f, 'v'));
    if (n === null || Number.isNaN(n) || n < 0) return formErr(f, t('errNumber'));
    submitting(f, async () => { await q(sb.from('app_settings').update({ value: String(n) }).eq('key', 'cylinder_low_bar')); SETTINGS.cylinder_low_bar = n; toast(t('saved')); viewModels(); });
  };
  app.querySelectorAll('form.md').forEach(f => f.onsubmit = e => {
    e.preventDefault();
    submitting(f, async () => { await q(sb.from('instrument_models').update({ model_name: val(f, 'model_name') || '(δεν έχει οριστεί)' }).eq('id', f.dataset.id)); toast(t('saved')); viewModels(); });
  });
  $('#newMd').onsubmit = e => {
    e.preventDefault(); const f = e.target; if (!f.elements.family.value || !val(f, 'model_name')) return formErr(f, t('errRequired'));
    submitting(f, async () => { await q(sb.from('instrument_models').insert({ family: f.elements.family.value, manufacturer: null, model_name: val(f, 'model_name') })); toast(t('saved')); viewModels(); });
  };
}

async function viewNewStation() {
  app.innerHTML = `${backLink('#')}<h1>${t('newStationTitle')}</h1>
    <form id="f" novalidate>
      <label class="f">${t('stationName')} *<input type="text" name="name" autocomplete="off"></label>
      <label class="f">${t('stationLoc')} <small>${t('optional')}</small><input type="text" name="location" autocomplete="off"></label>
      <label class="f">${t('stationCode')} <small>${t('codeHelp')}</small><input type="text" name="code" autocomplete="off" autocapitalize="characters"></label>
      <button class="btn green" type="submit">${t('save')}</button><a class="btn light" href="#">${t('cancel')}</a>
    </form>`;
  $('#f').onsubmit = e => {
    e.preventDefault(); const f = e.target, name = val(f, 'name');
    if (!name) return formErr(f, t('errRequired'));
    submitting(f, async () => {
      const row = await q(sb.from('stations').insert({ name, code: val(f, 'code') || name, location: val(f, 'location') || null }).select('id').single());
      toast(t('saved')); location.hash = 's/' + row.id;
    });
  };
}

/* ---------- Views: one analyser ---------- */
async function loadInstrument(id) {
  const [inst, placements] = await Promise.all([
    q(sb.from('instruments').select('*, model:instrument_models(id, family, model_name)').eq('id', id).maybeSingle()),
    q(sb.from('station_assignments').select('*, station:stations(id, name, code)').eq('instrument_id', id).order('installed_on', { ascending: false, nullsFirst: false }))
  ]);
  return { inst, placements, current: placements.find(p => !p.removed_on) };
}
async function viewInstrument(id) {
  const [{ inst, placements, current }, alarms, works, team] = await Promise.all([
    loadInstrument(id),
    q(sb.from('alarm_incidents').select('*').eq('instrument_id', id).order('started_at', { ascending: false })),
    q(sb.from('maintenance_records').select('*').eq('instrument_id', id).order('performed_on', { ascending: false })),
    q(sb.from('team_members').select('user_id, full_name'))
  ]);
  if (!inst) { app.innerHTML = `${backLink('#')}<p class="empty">${t('notFound')}</p>`; return; }
  const who = uid => (team.find(m => m.user_id === uid) || {}).full_name || '';
  const open = alarms.filter(a => a.status !== 'resolved');
  const needsCheck = inst.status === 'unconfirmed' || isFakeSerial(inst.serial_number);
  const events = [
    ...alarms.map(a => ({ d: a.started_at, html: `<div class="ev alarm"><div class="h"><span>⚠ ${t('evAlarm')}: ${esc(a.alarm_message)}</span><span class="d">${fmtTime(a.started_at)}</span></div>
      <p>${a.alarm_code ? `<b>#</b> ${esc(a.alarm_code)} · ` : ''}${esc(t('al_' + a.status))}${a.reported_by ? ` · ${t('by')}: ${esc(who(a.reported_by))}` : ''}</p>
      ${a.problem_description ? `<p>${esc(a.problem_description)}</p>` : ''}${a.root_cause ? `<p><b>${t('cause')}:</b> ${esc(a.root_cause)}</p>` : ''}${a.solution ? `<p><b>${t('solution')}:</b> ${esc(a.solution)}</p>` : ''}</div>` })),
    ...works.map(w => ({ d: w.performed_on + 'T23:59', html: `<div class="ev maint"><div class="h"><span>🔧 ${esc(t('wt_' + w.work_type))}</span><span class="d">${fmtDate(w.performed_on)}</span></div>
      ${w.findings ? `<p><b>${t('found')}:</b> ${esc(w.findings)}</p>` : ''}<p><b>${t('done')}:</b> ${esc(w.work_performed)}</p>
      <p><b>${t('by')}:</b> ${esc(w.technician_name)}${w.next_service_on ? ` · <b>${t('nextService')}:</b> ${fmtDate(w.next_service_on)}` : ''}</p>${w.notes ? `<p>${esc(w.notes)}</p>` : ''}</div>` })),
    ...placements.flatMap(p => [
      p.installed_on && { d: p.installed_on + 'T00:00', html: `<div class="ev move"><div class="h"><span>📍 ${t('evIn')}: ${esc(p.station.name)}</span><span class="d">${fmtDate(p.installed_on)}</span></div></div>` },
      p.removed_on && { d: p.removed_on + 'T00:01', html: `<div class="ev move"><div class="h"><span>📤 ${t('evOut')}: ${esc(p.station.name)}</span><span class="d">${fmtDate(p.removed_on)}</span></div></div>` }
    ].filter(Boolean)),
    ...(await deviceCalibrationEvents(id))
  ].sort((a, b) => (b.d || '').localeCompare(a.d || ''));

  const docs = await q(sb.from('documents').select('*').eq('kind', 'manual').eq('device_type', inst.model.family).or(`model_id.is.null,model_id.eq.${inst.model_id}`).order('title'));
  const urls = await signUrls(docs);
  app.innerHTML = `${backLink(current ? '#s/' + current.station.id : '#')}
    <div class="row">${badge(inst.model)}<div class="grow"><h1>${esc(devName(inst.model))}</h1>
    <p class="sub" style="margin:0">${serialText(inst.serial_number)} · ${esc(current ? current.station.name : t('toStorage'))}</p></div></div>
    ${open.map(a => `<div class="banner alarm"><b>⚠ ${t('problemOpen')}: ${esc(a.alarm_message)}</b>${fmtTime(a.started_at)}
      ${canEdit() ? `<a class="btn red" href="#i/${id}/work/${a.id}">🔧 ${t('fixBtn')}</a>` : ''}</div>`).join('')}
    ${needsCheck && !open.length ? `<div class="banner warn"><b>${t('checkTitle')}</b>${t('checkText')}${canEdit() ? `<a class="btn" href="#i/${id}/edit">${t('checkBtn')}</a>` : ''}</div>` : ''}
    ${canEdit() ? `<div class="actions">
      <a class="btn red" href="#i/${id}/alarm"><span class="ic">⚠</span>${t('reportProblem')}</a>
      <a class="btn" href="#i/${id}/work"><span class="ic">🔧</span>${t('logWork')}</a>
    </div>` : ''}
    <div class="panel"><dl class="facts">
      <dt>${t('status')}</dt><dd>${chip(inst.status)}</dd>
      <dt>${t('serial')}</dt><dd>${serialText(inst.serial_number)}</dd>
      <dt>${t('deviceType')}</dt><dd>${esc(devName(inst.model))}</dd>
      <dt>${t('model')}</dt><dd>${esc(modelLabel(inst.model))}</dd>
      <dt>${t('station')}</dt><dd>${esc(current ? current.station.name : t('toStorage'))}</dd>
      <dt>${t('since')}</dt><dd>${current ? fmtDate(current.installed_on) : t('notSet')}</dd>
      <dt>${t('purchase')}</dt><dd>${fmtDate(inst.purchase_date)}</dd>
      ${inst.notes ? `<dt>${t('notes')}</dt><dd>${esc(inst.notes)}</dd>` : ''}
    </dl></div>
    ${canEdit() ? `<div class="actions"><a class="btn light" href="#i/${id}/edit">✏️ ${t('edit')}</a><a class="btn light" href="#i/${id}/move">🚚 ${t('move')}</a></div>` : ''}
    <h2>📚 ${t('docsForDevice')}</h2>
    <div class="list">${docs.map(d => docCard(d, urls)).join('') || `<p class="empty">${t('noDocs')}</p>`}</div>
    <div class="row" style="margin:10px 0 0">${canEdit() ? `<a class="small-btn" style="display:inline-flex;align-items:center;text-decoration:none" href="#docs/new/${esc(inst.model.family)}">＋ ${t('uploadDoc')}</a>` : ''}<a class="small-btn" style="display:inline-flex;align-items:center;text-decoration:none" href="#docs">${t('allDocs')}</a></div>
    <h2>${t('history')}</h2><div class="hist">${events.map(e => e.html).join('') || `<p class="empty">${t('noHistory')}</p>`}</div>`;
}

/* ---------- Forms ---------- */
async function devicePicker(selectedModelId) {
  const models = await q(sb.from('instrument_models').select('*'));
  const sel = models.find(m => m.id === selectedModelId);
  const used = TYPES.filter(ty => models.some(m => m.family === ty.code));
  const html = `<div class="f"><label class="f">${t('deviceType')} *</label><div class="opts">${used.map(ty => opt('dtype', ty.code, ty.name, sel && sel.family === ty.code)).join('')}</div></div>
    <div class="f" id="modelPick"></div>`;
  const wire = form => {
    const draw = () => {
      const code = form.elements.dtype.value, box = form.querySelector('#modelPick');
      const ms = models.filter(m => m.family === code).sort((a, b) => isGenericModel(a) - isGenericModel(b) || a.model_name.localeCompare(b.model_name));
      if (!ms.length) { box.innerHTML = ''; return; }
      if (ms.length === 1) { box.innerHTML = `<input type="hidden" name="model_id" value="${esc(ms[0].id)}">`; return; }
      const pick = ms.find(m => sel && m.id === sel.id) || ms.find(isGenericModel) || ms[0];
      box.innerHTML = `<label class="f">${t('whichModel')} *</label><div class="opts one">${ms.map(m => opt('model_id', m.id, modelLabel(m), m.id === pick.id)).join('')}</div>`;
    };
    form.querySelectorAll('input[name=dtype]').forEach(r => r.addEventListener('change', draw));
    draw();
  };
  return { html, wire };
}
const statusOptions = sel => `<div class="opts">${STATUSES.map(s => opt('status', s, t('st_' + s), s === sel)).join('')}</div>`;

async function viewEditInstrument(id) {
  const { inst } = await loadInstrument(id);
  if (!inst) { app.innerHTML = `${backLink('#')}<p class="empty">${t('notFound')}</p>`; return; }
  const dp = await devicePicker(inst.model_id);
  app.innerHTML = `${backLink('#i/' + id)}<h1>${t('editTitle')}</h1>
    <form id="f" novalidate>
      <label class="f">${t('serialOpt')}<small>${t('serialHelp')}</small>
        <input type="text" name="serial" value="${isPlaceholder(inst.serial_number) ? '' : esc(inst.serial_number)}" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>
      <div class="f"><label class="f">${t('status')} *</label>${statusOptions(inst.status === 'unconfirmed' ? '' : inst.status)}</div>
      ${dp.html}
      <label class="f">${t('purchase')} <small>${t('optional')}</small><input type="date" name="purchase" value="${esc(inst.purchase_date || '')}"></label>
      <label class="f">${t('notes')} <small>${t('optional')}</small><textarea name="notes">${esc(inst.notes || '')}</textarea></label>
      <button class="btn green" type="submit">${t('save')}</button><a class="btn light" href="#i/${id}">${t('cancel')}</a>
    </form>`;
  dp.wire($('#f'));
  $('#f').onsubmit = e => {
    e.preventDefault(); const f = e.target;
    const serial = val(f, 'serial'), status = f.elements.status.value, model = f.elements.model_id ? f.elements.model_id.value : '';
    if (!status || !model) return formErr(f, t('errRequired'));
    submitting(f, async () => {
      await q(sb.from('instruments').update({ serial_number: serial || null, status, model_id: model, purchase_date: val(f, 'purchase') || null, notes: val(f, 'notes') || null }).eq('id', id));
      toast(t('saved')); location.hash = 'i/' + id;
    });
  };
}

async function viewAddInstrument(stationId) {
  const station = await q(sb.from('stations').select('*').eq('id', stationId).maybeSingle());
  if (!station) { app.innerHTML = `${backLink('#')}<p class="empty">${t('notFound')}</p>`; return; }
  const dp = await devicePicker(null);
  app.innerHTML = `${backLink('#s/' + stationId)}<h1>${t('addTitle')}</h1><p class="sub">${esc(station.name)}</p>
    <form id="f" novalidate>
      ${dp.html}
      <label class="f">${t('serialOpt')}<small>${t('serialHelp')}</small><input type="text" name="serial" autocomplete="off" autocapitalize="characters" spellcheck="false"></label>
      <div class="f"><label class="f">${t('status')} *</label>${statusOptions('operational')}</div>
      <label class="f">${t('installedOn')} *<input type="date" name="installed" value="${today()}"></label>
      <label class="f">${t('notes')} <small>${t('optional')}</small><textarea name="notes"></textarea></label>
      <button class="btn green" type="submit">${t('save')}</button><a class="btn light" href="#s/${stationId}">${t('cancel')}</a>
    </form>`;
  dp.wire($('#f'));
  $('#f').onsubmit = e => {
    e.preventDefault(); const f = e.target;
    const serial = val(f, 'serial'), status = f.elements.status.value, model = f.elements.model_id ? f.elements.model_id.value : '', installed = val(f, 'installed');
    if (!status || !model || !installed) return formErr(f, t('errRequired'));
    submitting(f, async () => {
      const newId = await q(sb.rpc('add_instrument_to_station', { p_station_id: stationId, p_model_id: model, p_serial: serial, p_status: status, p_installed_on: installed, p_notes: val(f, 'notes') || null }));
      toast(t('saved')); location.hash = 'i/' + newId;
    });
  };
}

async function viewAlarmForm(id) {
  const { inst, current } = await loadInstrument(id);
  if (!inst) { app.innerHTML = `${backLink('#')}<p class="empty">${t('notFound')}</p>`; return; }
  app.innerHTML = `${backLink('#i/' + id)}<h1>${t('alarmTitle')}</h1><p class="sub">${esc(devName(inst.model))} · ${isPlaceholder(inst.serial_number) ? '' : esc(inst.serial_number) + ' · '}${esc(current ? current.station.name : '')}</p>
    <form id="f" novalidate>
      <label class="f">${t('alarmMsg')} *<textarea name="msg" placeholder="${esc(t('alarmMsgPh'))}"></textarea></label>
      <label class="f">${t('alarmCode')} <small>${t('optional')}</small><input type="text" name="code" autocomplete="off"></label>
      <label class="f">${t('alarmWhen')} *<input type="datetime-local" name="when" value="${nowLocal()}"></label>
      <label class="f">${t('alarmMore')} <small>${t('optional')}</small><textarea name="desc"></textarea></label>
      <label class="check"><input type="checkbox" name="faulty" checked>${t('markFaulty')}</label>
      <button class="btn red" type="submit">⚠ ${t('save')}</button><a class="btn light" href="#i/${id}">${t('cancel')}</a>
    </form>`;
  $('#f').onsubmit = e => {
    e.preventDefault(); const f = e.target;
    const msg = val(f, 'msg'), when = val(f, 'when');
    if (!msg || !when) return formErr(f, t('errRequired'));
    submitting(f, async () => {
      await q(sb.from('alarm_incidents').insert({ instrument_id: id, alarm_message: msg, alarm_code: val(f, 'code') || null, started_at: new Date(when).toISOString(), problem_description: val(f, 'desc') || null, reported_by: me.user_id }));
      if (f.elements.faulty.checked) await q(sb.from('instruments').update({ status: 'faulty' }).eq('id', id));
      toast(t('saved')); location.hash = 'i/' + id;
    });
  };
}

async function viewWorkForm(id, alarmId) {
  const [{ inst, current }, alarm] = await Promise.all([loadInstrument(id), alarmId ? q(sb.from('alarm_incidents').select('*').eq('id', alarmId).maybeSingle()) : null]);
  if (!inst) { app.innerHTML = `${backLink('#')}<p class="empty">${t('notFound')}</p>`; return; }
  const openAlarms = alarm ? [] : await q(sb.from('alarm_incidents').select('id, alarm_message, started_at').eq('instrument_id', id).neq('status', 'resolved'));
  if (!alarm && openAlarms.length === 1) { location.replace('#i/' + id + '/work/' + openAlarms[0].id); return; }
  app.innerHTML = `${backLink('#i/' + id)}<h1>${t('maintTitle')}</h1><p class="sub">${esc(devName(inst.model))} · ${isPlaceholder(inst.serial_number) ? '' : esc(inst.serial_number) + ' · '}${esc(current ? current.station.name : '')}</p>
    ${alarm ? `<div class="banner alarm"><b>${t('forProblem')}:</b>${esc(alarm.alarm_message)} · ${fmtTime(alarm.started_at)}</div>` : ''}
    <form id="f" novalidate>
      ${openAlarms.length > 1 ? `<div class="f"><label class="f">${t('forProblem')}</label><div class="opts one">${opt('alarm', '', '—', true)}${openAlarms.map(a => opt('alarm', a.id, a.alarm_message + ' · ' + fmtDate(a.started_at), false)).join('')}</div></div>` : ''}
      <div class="f"><label class="f">${t('workType')} *</label><div class="opts">${WORK.map(w => opt('type', w, t('wt_' + w), w === (alarm ? 'repair' : ''))).join('')}</div></div>
      <label class="f">${t('whatFound')} <small>${t('optional')}</small><textarea name="findings" placeholder="${esc(t('whatFoundPh'))}"></textarea></label>
      <label class="f">${t('whatDone')} *<textarea name="work" placeholder="${esc(t('whatDonePh'))}"></textarea></label>
      <label class="f">${t('workDate')} *<input type="date" name="date" value="${today()}"></label>
      ${alarm || openAlarms.length > 1 ? `<label class="check"><input type="checkbox" name="solved" checked>${t('solved')}</label>` : ''}
      <label class="check"><input type="checkbox" name="works"${inst.status === 'operational' || alarm ? ' checked' : ''}>${t('worksNow')}</label>
      <label class="f">${t('nextServiceQ')} <small>${t('optional')}</small><input type="date" name="next"></label>
      <label class="f">${t('notes')} <small>${t('optional')}</small><textarea name="notes"></textarea></label>
      <button class="btn green" type="submit">🔧 ${t('save')}</button><a class="btn light" href="#i/${id}">${t('cancel')}</a>
    </form>`;
  $('#f').onsubmit = e => {
    e.preventDefault(); const f = e.target;
    const type = f.elements.type.value, work = val(f, 'work'), date = val(f, 'date');
    if (!type || !work || !date) return formErr(f, t('errRequired'));
    const linked = alarm ? alarm.id : (f.elements.alarm ? f.elements.alarm.value : '') || null;
    submitting(f, async () => {
      await q(sb.from('maintenance_records').insert({ instrument_id: id, alarm_incident_id: linked, performed_on: date, technician_id: me.user_id, technician_name: me.full_name, work_type: type, findings: val(f, 'findings') || null, work_performed: work, next_service_on: val(f, 'next') || null, notes: val(f, 'notes') || null }));
      if (linked && f.elements.solved && f.elements.solved.checked)
        await q(sb.from('alarm_incidents').update({ status: 'resolved', resolved_at: new Date().toISOString(), root_cause: val(f, 'findings') || null, solution: work }).eq('id', linked));
      if (f.elements.works.checked && inst.status !== 'operational') await q(sb.from('instruments').update({ status: 'operational' }).eq('id', id));
      toast(t('saved')); location.hash = 'i/' + id;
    });
  };
}

async function viewMove(id) {
  const [{ inst, current }, stations] = await Promise.all([loadInstrument(id), q(sb.from('stations').select('*').order('code'))]);
  if (!inst) { app.innerHTML = `${backLink('#')}<p class="empty">${t('notFound')}</p>`; return; }
  app.innerHTML = `${backLink('#i/' + id)}<h1>${t('moveTitle')}</h1><p class="sub">${esc(devName(inst.model))} · ${serialText(inst.serial_number)}</p>
    <form id="f" novalidate>
      <div class="f"><label class="f">${t('moveWhere')} *</label><div class="opts one">
        ${opt('dest', 'out', '📦 ' + t('toStorage'), false)}
        ${stations.map(s => opt('dest', s.id, s.name + (current && current.station.id === s.id ? ` (${t('current')})` : ''), false)).join('')}
      </div></div>
      <div class="f" id="why" hidden><label class="f">${t('whyOut')} *</label><div class="opts">${['under_repair', 'spare', 'retired'].map(s => opt('why', s, t('st_' + s), false)).join('')}</div></div>
      <label class="f">${t('moveDate')} *<input type="date" name="date" value="${today()}"></label>
      <button class="btn green" type="submit">${t('save')}</button><a class="btn light" href="#i/${id}">${t('cancel')}</a>
    </form>`;
  const f = $('#f');
  f.addEventListener('change', () => { $('#why').hidden = f.elements.dest.value !== 'out'; });
  f.onsubmit = e => {
    e.preventDefault();
    const dest = f.elements.dest.value, why = f.elements.why.value, date = val(f, 'date');
    if (!dest || !date || (dest === 'out' && !why)) return formErr(f, t('errRequired'));
    if (current && dest === current.station.id) { location.hash = 'i/' + id; return; }
    submitting(f, async () => {
      await q(sb.rpc('move_instrument', { p_instrument_id: id, p_new_station_id: dest === 'out' ? null : dest, p_on: date, p_new_status: dest === 'out' ? why : null }));
      toast(t('saved')); location.hash = dest === 'out' ? 'i/' + id : 's/' + dest;
    });
  };
}

/* ---------- Admin: team ---------- */
const ROLES = ['admin', 'editor', 'viewer'];
async function viewAdmin() {
  if (me.role !== 'admin') { location.hash = ''; return; }
  const team = await q(sb.from('team_members').select('*').order('created_at'));
  const pending = team.filter(m => !m.active), active = team.filter(m => m.active);
  const head = m => `<b>${esc(m.full_name)}</b>${m.user_id === me.user_id ? ` (${t('you')})` : ''}<br><span class="sub" style="font-size:15px">${esc(m.email || '')}</span>`;
  app.innerHTML = `${backLink('#')}<h1>${t('admin')}</h1><p class="sub">${t('roleHelp')}</p>
    ${pending.length ? `<h2>${t('waiting')} (${pending.length})</h2><div class="list">${pending.map(m => `<div class="panel">${head(m)}
      <div class="sub" style="font-size:15px;margin:4px 0 10px">${fmtTime(m.created_at)}</div>
      <div class="list"><button class="btn green" data-tm="${m.user_id}" data-do="editor">✓ ${t('approveEditor')}</button>
      <button class="btn light" data-tm="${m.user_id}" data-do="viewer">✓ ${t('approveViewer')}</button>
      <button class="small-btn red" data-tm="${m.user_id}" data-do="del">${t('reject')}</button></div></div>`).join('')}</div>` : ''}
    <h2>${t('team')}</h2><div class="list">${active.map(m => `<div class="panel">${head(m)}
      ${m.user_id === me.user_id ? `<div style="margin-top:8px">${chip('operational').replace(t('st_operational'), t('role_' + m.role))}</div>` : `
      <div class="sub" style="font-size:15px;margin:10px 0 6px">${t('roleLbl')}:</div><div class="opts one" style="gap:6px">${ROLES.map(r => `<button type="button" class="small-btn${m.role === r ? ' blue' : ''}" style="text-align:left" data-tm="${m.user_id}" data-do="${r}"${m.role === r ? ' disabled' : ''}>${m.role === r ? '✓ ' : ''}${t('role_' + r)}</button>`).join('')}</div>
      <div class="row" style="margin-top:8px"><button class="small-btn red" data-tm="${m.user_id}" data-do="off">${t('deactivate')}</button></div>`}</div>`).join('')}</div>`;
  app.querySelectorAll('[data-tm]').forEach(b => b.onclick = async () => {
    const uid = b.dataset.tm, act = b.dataset.do;
    if ((act === 'del' || act === 'off') && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = t('confirmReject'); return; }
    try {
      if (act === 'del') await q(sb.from('team_members').delete().eq('user_id', uid));
      else if (act === 'off') await q(sb.from('team_members').update({ active: false }).eq('user_id', uid));
      else await q(sb.from('team_members').update({ role: act, active: true }).eq('user_id', uid));
      toast(t('saved')); viewAdmin();
    } catch (e) { toast(errText(e), true); }
  });
}

/* ---------- Manuals library (private storage bucket "manuals") ---------- */
const MAX_FILE = 50 * 1024 * 1024;
const fmtSize = n => !n ? '' : n < 1048576 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toFixed(1) + ' MB';
async function signUrls(docs) {
  if (!docs.length) return {};
  const { data, error } = await sb.storage.from('manuals').createSignedUrls(docs.map(d => d.file_path), 3600);
  if (error) throw error;
  return Object.fromEntries((data || []).map(x => [x.path, x.signedUrl]));
}
const docIcon = d => /pdf/.test(d.mime_type || '') ? '📕' : /image/.test(d.mime_type || '') ? '🖼️' : /sheet|excel/.test(d.mime_type || '') ? '📊' : '📄';
function docCard(d, urls, models) {
  const m = models && d.model_id ? models.find(x => x.id === d.model_id) : null;
  return `<div class="card" style="align-items:center">
    <a href="${esc(urls[d.file_path] || '#')}" target="_blank" rel="noopener" style="display:flex;gap:14px;align-items:center;flex:1;text-decoration:none;color:inherit">
    <span style="font-size:30px">${docIcon(d)}</span><span class="main"><span class="t1">${esc(d.title)}</span>
    <span class="t2">${m ? esc(modelLabel(m)) + ' · ' : ''}${esc(fmtSize(d.file_size))} · ${fmtDate(d.created_at)}</span></span></a>
    ${me.role === 'admin' ? `<button class="small-btn red" data-deldoc="${d.id}" type="button">${t('delete')}</button>` : ''}</div>`;
}
async function viewDocs() {
  const [docs, models] = await Promise.all([q(sb.from('documents').select('*').eq('kind', 'manual').order('title')), q(sb.from('instrument_models').select('*'))]);
  const urls = await signUrls(docs);
  app.innerHTML = `${backLink('#')}<h1>📚 ${t('docs')}</h1><p class="sub">${t('docsSub')}</p>
    ${canEdit() ? `<div class="actions" style="margin-top:0"><a class="btn wide" href="#docs/new">＋ ${t('uploadDoc')}</a></div>` : ''}
    ${docs.length > 5 ? `<input class="search" id="search" type="search" placeholder="${esc(t('searchDocs'))}" autocomplete="off">` : ''}
    <div id="docList"></div>`;
  const draw = () => {
    const s = ($('#search') ? $('#search').value : '').trim().toLowerCase();
    const list = docs.filter(d => !s || [d.title, d.file_name, d.notes, d.device_type && typeOf(d.device_type).name].some(v => (v || '').toLowerCase().includes(s)));
    const groups = [{ code: null, name: t('general') }, ...TYPES].map(ty => ({ ty, items: list.filter(d => (d.device_type || null) === ty.code) })).filter(g => g.items.length);
    $('#docList').innerHTML = groups.map(g => `<h2>${g.ty.code ? badge({ family: g.ty.code }) + ' ' : ''}${esc(g.ty.name)}</h2><div class="list">${g.items.map(d => docCard(d, urls, models)).join('')}</div>`).join('')
      || `<p class="empty">${docs.length ? t('noResults') : t('noDocs')}</p>`;
    app.querySelectorAll('[data-deldoc]').forEach(b => b.onclick = async () => {
      if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = t('confirmReject'); return; }
      const d = docs.find(x => x.id === b.dataset.deldoc);
      try {
        const { error } = await sb.storage.from('manuals').remove([d.file_path]); if (error) throw error;
        await q(sb.from('documents').delete().eq('id', d.id));
        toast(t('saved')); viewDocs();
      } catch (e) { toast(errText(e), true); }
    });
  };
  if ($('#search')) $('#search').oninput = draw;
  draw();
}
async function viewUploadDoc(typeCode) {
  const models = await q(sb.from('instrument_models').select('*'));
  app.innerHTML = `${backLink(typeCode ? 'javascript:history.back()' : '#docs')}<h1>${t('uploadDoc')}</h1>
    <form id="f" novalidate>
      <label class="f">${t('docFile')} *<small>${t('docFileHelp')}</small>
        <input type="file" name="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.heic,.txt,.doc,.docx,.xls,.xlsx,.zip,application/pdf,image/*" style="min-height:54px;border:2px dashed var(--line);border-radius:12px;padding:12px;background:#fff;width:100%"></label>
      <label class="f">${t('docTitle')} *<input type="text" name="title" autocomplete="off"></label>
      <label class="f">${t('docFor')}<select name="dtype"><option value="">${t('general')}</option>${TYPES.map(ty => `<option value="${esc(ty.code)}"${ty.code === typeCode ? ' selected' : ''}>${esc(ty.name)}</option>`).join('')}</select></label>
      <label class="f" id="mdl">${t('docModel')} <small>${t('optional')}</small><select name="model"></select></label>
      <label class="f">${t('notes')} <small>${t('optional')}</small><textarea name="notes"></textarea></label>
      <button class="btn green" type="submit">⬆ ${t('uploadDoc')}</button><a class="btn light" href="#docs">${t('cancel')}</a>
    </form>`;
  const f = $('#f');
  const drawModels = () => {
    const ms = models.filter(m => m.family === f.elements.dtype.value && !isGenericModel(m));
    $('#mdl').hidden = !ms.length;
    f.elements.model.innerHTML = `<option value="">${t('allModels')}</option>` + ms.map(m => `<option value="${m.id}">${esc(m.model_name)}</option>`).join('');
  };
  f.elements.dtype.onchange = drawModels; drawModels();
  f.elements.file.onchange = () => { const file = f.elements.file.files[0]; if (file && !val(f, 'title')) f.elements.title.value = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '); };
  f.onsubmit = e => {
    e.preventDefault();
    const file = f.elements.file.files[0], title = val(f, 'title');
    if (!file || !title) return formErr(f, t('errRequired'));
    if (file.size > MAX_FILE) return formErr(f, t('errFileSize'));
    submitting(f, async () => {
      f.querySelector('button[type=submit]').textContent = t('uploading');
      const dtype = f.elements.dtype.value || null;
      const safe = file.name.normalize('NFD').replace(/[^\w.\-]+/g, '_').replace(/_+/g, '_').slice(-80) || 'file';
      const path = `${dtype || 'general'}/${Date.now()}-${safe}`;
      const up = await sb.storage.from('manuals').upload(path, file, { contentType: file.type || undefined, upsert: false });
      if (up.error) {
        const m = up.error.message || '';
        throw Object.assign(new Error(/mime|type/i.test(m) ? t('errFileType') : /size|large/i.test(m) ? t('errFileSize') : errText(up.error)), { friendly: true });
      }
      await q(sb.from('documents').insert({ title, device_type: dtype, model_id: f.elements.model.value || null, file_path: path, file_name: file.name, file_size: file.size, mime_type: file.type || null, notes: val(f, 'notes') || null }));
      toast(t('saved')); location.hash = 'docs';
    });
  };
}

/* ---------- Change log ---------- */
const FIELD_LBL = { serial_number: 'serial', status: 'status', model_id: 'model', purchase_date: 'purchase', notes: 'notes', name: 'stationName', location: 'stationLoc',
  code: 'stationCode', model_name: 'modelName', installed_on: 'installedOn', removed_on: 'removedOnLbl', station_id: 'station', role: 'roleLbl', active: 'activeLbl',
  full_name: 'fullName', alarm_message: 'evAlarm', alarm_code: 'alarmCode', started_at: 'alarmWhen', resolved_at: 'resolvedAtLbl', root_cause: 'cause', solution: 'solution',
  problem_description: 'alarmMore', badge: 'badgeLbl', family: 'deviceType', title: 'docTitle', device_type: 'deviceType', file_name: 'docFile', findings: 'found', work_performed: 'done', work_type: 'workType', performed_on: 'workDate', next_service_on: 'nextService' };
const SKIP_FIELDS = ['id', 'created_at', 'user_id', 'instrument_id', 'technician_id', 'technician_name', 'reported_by', 'alarm_incident_id', 'email'];
async function viewChanges() {
  const [rows, stations, models, insts] = await Promise.all([
    q(sb.from('audit_log').select('*').order('at', { ascending: false }).limit(400)),
    q(sb.from('stations').select('id, name')), q(sb.from('instrument_models').select('id, family, model_name')),
    q(sb.from('instruments').select('id, serial_number, model_id'))
  ]);
  const stName = id => (stations.find(x => x.id === id) || {}).name || '?';
  const fam = id => typeOf((models.find(x => x.id === id) || {}).family).name;
  const instLabel = (id, fallback) => { const i = insts.find(x => x.id === id) || fallback; return i ? `${fam(i.model_id)} ${isPlaceholder(i.serial_number) ? '(' + t('noSerial') + ')' : i.serial_number}` : '?'; };
  const fmtVal = (tbl, k, v) => {
    if (v === null || v === undefined || v === '') return t('notSet');
    if (k === 'model_id') { const m = models.find(x => x.id === v); return m ? `${fam(v)} · ${modelLabel(m)}` : '?'; }
    if (k === 'station_id') return stName(v); if (k === 'family' || k === 'device_type') return typeOf(v).name;
    if (k === 'status') return t((tbl === 'alarm_incidents' ? 'al_' : 'st_') + v);
    if (k === 'role') return t('role_' + v); if (k === 'work_type') return t('wt_' + v); if (k === 'active') return v ? t('yes') : t('no');
    if (/_at$/.test(k)) return fmtTime(v); if (/_on$|_date$/.test(k)) return fmtDate(v);
    return String(v);
  };
  const label = r => {
    const d = r.new_data || r.old_data || {};
    switch (r.table_name) {
      case 'instruments': return instLabel(d.id, d);
      case 'station_assignments': return `${instLabel(d.instrument_id)} · ${stName(d.station_id)}`;
      case 'alarm_incidents': return `${instLabel(d.instrument_id)}: ${d.alarm_message || ''}`;
      case 'maintenance_records': return `${instLabel(d.instrument_id)}: ${t('wt_' + d.work_type)}`;
      case 'part_installations': return instLabel(d.instrument_id);
      case 'stations': return d.name; case 'instrument_models': return `${typeOf(d.family).name} · ${modelLabel(d)}`;
      case 'device_types': return d.name;
      case 'documents': return `${d.title} (${d.file_name})`;
      case 'calibrations': return `${stName(d.station_id)} · ${fmtDate(d.performed_on)}`;
      case 'calibration_values': return prettyGas(d.parameter || '');
      case 'calibration_cylinders': return `${prettyGas(d.gas || '')}: ${fmtNum(d.pressure_bar)} bar`;
      case 'app_settings': return `${d.key} = ${d.value}`;
      case 'team_members': return d.full_name; case 'spare_parts': return d.part_number;
      default: return '';
    }
  };
  const diff = r => {
    if (r.action !== 'update') return '';
    const o = r.old_data || {}, n = r.new_data || {};
    return Object.keys(n).filter(k => !SKIP_FIELDS.includes(k) && JSON.stringify(o[k]) !== JSON.stringify(n[k]))
      .map(k => `<p><b>${esc(FIELD_LBL[k] ? t(FIELD_LBL[k]) : k)}:</b> ${esc(fmtVal(r.table_name, k, o[k]))} → <b style="color:var(--ink)">${esc(fmtVal(r.table_name, k, n[k]))}</b></p>`).join('');
  };
  const link = r => { const d = r.new_data || r.old_data || {}; const iid = r.table_name === 'instruments' ? d.id : d.instrument_id;
    return r.action !== 'delete' && iid && insts.some(x => x.id === iid) ? `#i/${iid}` : r.table_name === 'stations' && r.action !== 'delete' ? `#s/${d.id}` : ''; };
  const people = [...new Set(rows.map(r => r.user_name || t('system')))].sort();
  app.innerHTML = `${backLink('#')}<h1>${t('changes')}</h1><p class="sub">${t('changesSub')}</p>
    ${people.length > 1 ? `<select id="who" style="margin-bottom:14px"><option value="">${t('allPeople')}</option>${people.map(p => `<option>${esc(p)}</option>`).join('')}</select>` : ''}
    <div class="hist" id="log"></div><div class="actions"><button class="btn light wide" id="more" hidden>${t('showMore')}</button></div>`;
  let shown = 50;
  const draw = () => {
    const who = $('#who') ? $('#who').value : '';
    const list = rows.filter(r => !who || (r.user_name || t('system')) === who);
    $('#log').innerHTML = list.slice(0, shown).map(r => { const href = link(r);
      return `<div class="ev ${r.action === 'delete' ? 'alarm' : r.action === 'insert' ? 'maint' : 'move'}"><div class="h"><span>👤 ${esc(r.user_name || t('system'))}</span><span class="d">${fmtTime(r.at)}</span></div>
      <p>${t('act_' + r.action)} ${t('tb_' + r.table_name)}: ${href ? `<a href="${href}">${esc(label(r))}</a>` : esc(label(r))}</p>${diff(r)}</div>`; }).join('') || `<p class="empty">${t('noChanges')}</p>`;
    $('#more').hidden = list.length <= shown;
  };
  if ($('#who')) $('#who').onchange = () => { shown = 50; draw(); };
  $('#more').onclick = () => { shown += 50; draw(); };
  draw();
}

/* ---------- Auth views ---------- */
const pwField = (name, label, help) => `<label class="f">${label} *${help ? `<small>${help}</small>` : ''}<input type="password" name="${name}" autocomplete="${name === 'password' ? 'current-password' : 'new-password'}"></label>
  <label class="check" style="padding:10px 14px"><input type="checkbox" class="showpw">${t('showPw')}</label>`;
const wirePw = f => f.querySelectorAll('.showpw').forEach(c => c.onchange = () => f.querySelectorAll('input[type=password],input[data-pw]').forEach(i => { i.dataset.pw = 1; i.type = c.checked ? 'text' : 'password'; }));
const redirectUrl = () => location.origin + location.pathname;

function viewLogin(mode = 'login') {
  const titles = { login: t('login'), signup: t('signup'), reset: t('resetTitle') };
  app.innerHTML = `<div class="auth"><div class="logo">🔧</div><h1 class="center">${titles[mode]}</h1><p class="sub center">${t('app')}</p>
    <form id="f" novalidate>
      ${mode === 'signup' ? `<label class="f">${t('fullName')} *<input type="text" name="name" autocomplete="name"></label>` : ''}
      <label class="f">${t('email')} *<input type="email" name="email" autocomplete="email" inputmode="email" autocapitalize="none"></label>
      ${mode === 'reset' ? '' : pwField(mode === 'signup' ? 'newpassword' : 'password', t('password'), mode === 'signup' ? t('pwHelp') : '')}
      <button class="btn" type="submit">${mode === 'login' ? t('loginBtn') : mode === 'signup' ? t('signupBtn') : t('resetSend')}</button>
    </form>
    <div class="center">${mode === 'login' ? `<button class="link-btn" data-mode="signup">${t('noAccount')}</button><br><button class="link-btn" data-mode="reset">${t('forgot')}</button>`
      : `<button class="link-btn" data-mode="login">${t('haveAccount')}</button>`}</div></div>`;
  const f = $('#f'); wirePw(f);
  app.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => viewLogin(b.dataset.mode));
  f.onsubmit = e => {
    e.preventDefault();
    const email = val(f, 'email'), pw = f.elements.password?.value || f.elements.newpassword?.value || '';
    if (!email || (mode !== 'reset' && !pw) || (mode === 'signup' && !val(f, 'name'))) return formErr(f, t('errRequired'));
    if (mode === 'signup' && pw.length < 8) return formErr(f, t('pwHelp'));
    submitting(f, async () => {
      if (mode === 'login') {
        const { error } = await sb.auth.signInWithPassword({ email, password: pw });
        if (error) throw Object.assign(new Error(/confirm/i.test(error.message) ? t('errNotConfirmed') : t('errLogin')), { friendly: true });
        await boot();
      } else if (mode === 'signup') {
        const { error } = await sb.auth.signUp({ email, password: pw, options: { data: { full_name: val(f, 'name') }, emailRedirectTo: redirectUrl() } });
        if (error) throw error;
        app.innerHTML = `<div class="auth"><div class="logo">📧</div><div class="banner ok">${t('checkEmail')}</div><button class="btn light" data-mode="login">${t('login')}</button></div>`;
        app.querySelector('[data-mode]').onclick = () => viewLogin('login');
      } else {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: redirectUrl() });
        if (error) throw error;
        app.innerHTML = `<div class="auth"><div class="banner ok">${t('resetSent')}</div><button class="btn light" data-mode="login">${t('login')}</button></div>`;
        app.querySelector('[data-mode]').onclick = () => viewLogin('login');
      }
    }).catch(() => {});
  };
}

function viewNewPassword() {
  app.innerHTML = `<div class="auth"><h1 class="center">${t('resetTitle')}</h1><form id="f" novalidate>${pwField('newpassword', t('newPw'), t('pwHelp'))}<button class="btn" type="submit">${t('save')}</button></form></div>`;
  const f = $('#f'); wirePw(f);
  f.onsubmit = e => {
    e.preventDefault(); const pw = f.elements.newpassword.value;
    if (pw.length < 8) return formErr(f, t('pwHelp'));
    submitting(f, async () => { const { error } = await sb.auth.updateUser({ password: pw }); if (error) throw error; recovering = false; toast(t('pwChanged')); await boot(); });
  };
}
function viewPending() {
  app.innerHTML = `<div class="auth"><div class="logo">⏳</div><h1 class="center">${t('pendingTitle')}</h1><div class="banner warn">${t('pendingText')}</div>
    <button class="btn" data-act="refresh">${t('refresh')}</button><p></p><button class="btn light" data-act="logout">${t('logout')}</button></div>`;
}

/* ---------- Start ---------- */
sb.auth.onAuthStateChange(evt => { if (evt === 'PASSWORD_RECOVERY') { recovering = true; route(); } });
async function boot() {
  try { await loadMe(); if (me && me.active) await Promise.all([loadTypes(), loadSettings()]); } catch (e) { console.error(e); }
  applyLang();
  if (location.hash.includes('access_token') || location.hash.includes('error')) history.replaceState(null, '', location.pathname);
  await route();
}
boot();
