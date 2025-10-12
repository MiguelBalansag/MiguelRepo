import React, { useState } from "react";
import { 
  View, 
  Text, 
  FlatList, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Image // <-- Imported Image component
} from "react-native";

// Dummy profile picture URLs for demonstration (replace with actual URLs in a real app)
const dummyProfilePics = {
  user1: 'https://via.placeholder.com/150/0000FF/808080?text=U1', // Blue circle placeholder
  user2: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=U2', // Red circle placeholder
  user3: 'https://via.placeholder.com/150/008000/FFFFFF?text=U3', // Green circle placeholder
};

export default function CommentSection() {
  const [comments, setComments] = useState([
    // Added a 'profilePic' property to each comment
    { id: "1", text: "This is the first comment!", profilePic: dummyProfilePics.user1, username: "Alice" },
    { id: "2", text: "Nice post 👍", profilePic: dummyProfilePics.user2, username: "Bob" },
    { id: "3", text: "Love this view!", profilePic: dummyProfilePics.user3, username: "Charlie" },
  ]);
  const [newComment, setNewComment] = useState("");

  const addComment = () => {
    if (newComment.trim().length === 0) return;
    
    // In a real app, you'd fetch the current user's info, 
    // but here we'll use a placeholder for new comments
    const newCommentObject = { 
      id: Date.now().toString(), 
      text: newComment,
      profilePic: dummyProfilePics.user1, // Placeholder for the current user
      username: "You"
    };

    setComments([newCommentObject, ...comments]); // Added new comment to the top
    setNewComment("");
  };

  const renderItem = ({ item }) => (
    <View style={styles.commentContainer}>
      {/* Profile Picture Placeholder */}
      <Image 
        source={{ uri: item.profilePic }} 
        style={styles.profilePic} 
      />
      
      <View style={styles.commentContent}>
        <Text style={styles.usernameText}>{item.username}</Text>
        <Text style={styles.commentText}>{item.text}</Text>
        <TouchableOpacity style={styles.replyBtn}>
          <Text style={styles.replyText}>Reply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      
      {/* Main Picture Placeholder (The post the comments are about) */}
      <View style={styles.postImagePlaceholder}>
        <Text style={styles.placeholderText}>[Post Image Placeholder]</Text>
      </View>
      
      {/* --- */}

      <FlatList 
        data={comments} 
        keyExtractor={(item) => item.id} 
        renderItem={renderItem} 
        inverted // To show the newest comment at the top, like most apps
      />

      {/* --- */}

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Write a comment..."
          value={newComment}
          onChangeText={setNewComment}
          multiline
        />
        <TouchableOpacity style={styles.sendBtn} onPress={addComment}>
          <Text style={styles.sendText}>Post</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ---

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 10, 
    backgroundColor: "#fff" 
  },
  
  // New Styles for the Main Post Picture
  postImagePlaceholder: {
    height: 200, // Fixed height for the picture area
    backgroundColor: '#eee', // Light gray background
    borderRadius: 10,
    marginBottom: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  placeholderText: {
    color: '#999',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // Updated Styles for Comments
  commentContainer: { // Renamed from commentBox to better describe the overall structure
    flexDirection: "row",
    paddingVertical: 8,
    paddingHorizontal: 5,
    marginBottom: 5,
    alignItems: 'flex-start', // Align content to the top
  },
  
  // New Styles for Profile Picture
  profilePic: {
    width: 35,
    height: 35,
    borderRadius: 17.5, // Half of width/height for a circle
    marginRight: 10,
    backgroundColor: '#ccc', // Fallback color
  },
  
  commentContent: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 10,
    borderRadius: 15,
  },
  usernameText: {
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 2,
    color: '#333'
  },
  commentText: { 
    fontSize: 16, 
    color: "#333" 
  },
  replyBtn: { 
    paddingTop: 5,
    alignSelf: 'flex-end', // Align reply button to the right within the content box
  },
  replyText: { 
    color: "#007bff", 
    fontWeight: "500",
    fontSize: 12, // Smaller font for reply
  },
  
  // Existing Styles for Input
  inputRow: {
    flexDirection: "row",
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingTop: 10,
    alignItems: 'flex-end'
  },
  input: {
    flex: 1,
    maxHeight: 100, // Limit height for multiline input
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8, // Added vertical padding for better multiline look
  },
  sendBtn: {
    marginLeft: 10,
    marginBottom: 0, // Removed the extra margin from your original code
    backgroundColor: "#007bff",
    paddingHorizontal: 15,
    height: 40, // Set a fixed height
    justifyContent: "center",
    borderRadius: 20,
  },
  sendText: { 
    color: "#fff", 
    fontWeight: "600" 
  },
});