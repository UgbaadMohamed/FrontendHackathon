import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  // Homepage
  container: {
    flex: 1,
    backgroundColor: '#e6f7e6', // Pastel green background
  },
  topNav: {
    flexDirection: 'row',
    backgroundColor: '#1E3A8A', // Blue for top nav bar
    paddingVertical: 14,
    paddingHorizontal: 16,
    justifyContent: 'space-around',
  },
  navItem: {
    paddingVertical: 10,
  },
  navItemText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  gif: {
    width: 300,
    height: 180,
    alignSelf: 'center',
    marginBottom: 20,
  },
  cardContainer: {
    marginTop: 40,
    alignContent: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 40,
    borderRadius: 20,
    width: '90%',
    alignSelf: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 2,
    borderColor: '#1E3A8A', // Blue border color
    marginBottom: 20,  
  },
  questionText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1E3A8A', // Blue color for the question text
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  answerButton: {
    backgroundColor: '#1E3A8A', // Blue for the answer button
    padding: 10,
    borderRadius: 50,
    alignItems: 'center',
    width: 120,
  },
  othersAnswerButton: {
    backgroundColor: '#4B73D6', // Light blue for contrast
    padding: 10,
    borderRadius: 50,
    alignItems: 'center',
    width: 120,
  },
  answerButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  previousText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1E3A8A', // Blue color for previous question text
  },
  previousButton: {
    backgroundColor: '#4B73D6', // Light blue for previous button
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  previousButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#1E3A8A', // Blue background for bottom bar
    width: '100%',
    paddingVertical: 15,
    position: 'absolute',
    bottom: 0,
    borderTopWidth: 1,
    borderTopColor: '#dcdcdc',
  },
  bottomBarButton: {
    alignItems: 'center',
  },
  bottomBarText: {
    fontSize: 14,
    color: '#ffffff',
    marginTop: 4,
    fontWeight: 'bold',
  },
  scrollContainer: {
    flex: 1,
    paddingBottom: 60, // Adjusts padding for content above bottom bar
  },

  // Opinion Page Styles
  opinionCard: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 20,
    marginBottom: 50,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    borderWidth: 2,
    borderColor: '#1E3A8A', // Blue border color
  },
  opinionQuestionBox: {
    marginTop: 40,
    backgroundColor: '#ffffff',
    padding: 25,
    borderRadius: 15,
    elevation: 3,
    borderWidth: 2,
    borderColor: '#1E3A8A', // Blue border color
    marginBottom: 30,
  },
  opinionQuestionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E3A8A', // Blue color for question text
    textAlign: 'center',
  },
  opinionInputBox: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    backgroundColor: '#ffffff',
    padding: 15,
    marginVertical: 10,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  opinionSubmitButton: {
    backgroundColor: '#1E3A8A', // Blue color for the submit button
    padding: 12,
    borderRadius: 50,
    alignItems: 'center',
    marginTop: 10,
  },
  opinionSubmitButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  opinionSubmittedBox: {
    backgroundColor: '#D1E7F8', // Soft blue background for submitted box
    padding: 15,
    borderRadius: 10,
    borderColor: '#A0C4F5', // Soft blue border color
    borderWidth: 1,
    marginTop: 20,
  },
  opinionSubmittedText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },


  // Other page (styled similarly to homepage)
  otherContainer: {
    flex: 1,
    backgroundColor: '#e6f7e6', // Pastel green background
    padding: 10,
    marginBottom: 100,
  },
  otherQuestionBox: {
    backgroundColor: '#ffffff',
    padding: 35,
    borderRadius: 10,
    elevation: 3,
    borderWidth: 2,
    borderColor: '#1E3A8A', // Blue border color
    marginBottom: 80,
  },
  otherQuestionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E3A8A', // Blue color for other questions
    textAlign: 'center',
  },
  commentsList: {
    paddingBottom: 20,
  },
  commentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    padding: 15,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    elevation: 1,
    borderWidth: 1,
    borderColor: '#4B73D6', // Light blue border color for comments
  },
  profileImage: {
    width: 50,
    height: 55,
    borderRadius: 25,
    marginRight: 10,
    backgroundColor: '#ddd',
  },
  commentTextContainer: {
    flex: 1,
  },
  nameText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  commentText: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },


  previousAnswerCard: {
    backgroundColor: '#ffffff',
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#1E3A8A', // Blue border color
  },
  questionText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E3A8A', // Blue color for previous question text
    marginBottom: 5,
  },
  answerText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  dateText: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E3A8A', // Blue color for header text
    textAlign: 'center',
    marginBottom: 10,
  },


  // Profile
  profileContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: '#e6f7e6', // Pastel green background
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1E3A8A', // Blue color for profile header
  },
  profileImageContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  uploadButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#1E3A8A', // Blue button for uploading profile picture
    borderRadius: 25,
  },
  uploadButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  profileInfoContainer: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#1E3A8A', // Blue border color for profile info box
    width: '90%',
    alignSelf: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  text: {
    fontSize: 18,
    color: '#555',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#1E3A8A', // Blue border color for input fields
    padding: 8,
    marginBottom: 20,
    borderRadius: 4,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  editButton: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    backgroundColor: '#1E3A8A', // Blue color for edit button
    borderRadius: 25,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  error: {
    color: 'red',
    fontSize: 16,
  },
  
});

export default styles;
