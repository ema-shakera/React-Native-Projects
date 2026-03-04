import { View, Text, Image, StyleSheet } from "react-native";

export default function Tweet({ tweet }) {
  return (
    <View style={styles.tweetContainer}>
      <Image source={{ uri: tweet.author.avatar }} style={styles.avatar} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{tweet.author.name}</Text>
          <Text style={styles.screenName}>@{tweet.author.screenName}</Text>
        </View>
        <Text style={styles.text}>{tweet.fullText}</Text>
        <View style={styles.stats}>
          <Text style={styles.stat}>{tweet.replyCount} Replies</Text>
          <Text style={styles.stat}>{tweet.retweetCount} Retweets</Text>
          <Text style={styles.stat}>{tweet.favoriteCount} Likes</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tweetContainer: {
    flexDirection: "row",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e1e8ed",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  name: {
    fontWeight: "bold",
    fontSize: 14,
    marginRight: 8,
  },
  screenName: {
    color: "#657786",
    fontSize: 14,
  },
  text: {
    fontSize: 14,
    marginBottom: 8,
    color: "#0f1419",
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  stat: {
    color: "#657786",
    fontSize: 12,
  },
});
