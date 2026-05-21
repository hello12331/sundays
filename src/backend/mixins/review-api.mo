import ReviewTypes "../types/review";
import ReviewLib "../lib/review";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  reviews : List.List<ReviewTypes.Review>,
  state : { var nextReviewId : Nat }
) {
  public query func getApprovedReviews() : async [ReviewTypes.Review] {
    reviews.filter(func(r) { r.status == "approved" }).toArray();
  };

  public shared func submitPublicReview(
    customerName : Text,
    productId : Nat,
    productName : Text,
    rating : Nat,
    reviewText : Text,
    images : [Text],
    profileImage : ?Text
  ) : async ReviewTypes.Review {
    let id = state.nextReviewId;
    state.nextReviewId += 1;
    let review : ReviewTypes.Review = {
      id;
      customerId = 0;
      customerName;
      productId;
      productName;
      rating;
      reviewText;
      images;
      profileImage;
      status = "pending";
      adminReply = "";
      isVerifiedPurchase = false;
      createdAt = ReviewLib.now();
    };
    reviews.add(review);
    review;
  };

  public query func getReviews() : async [ReviewTypes.Review] {
    reviews.toArray();
  };

  public shared func updateReviewStatus(id : Nat, status : Text) : async ?ReviewTypes.Review {
    var updated : ?ReviewTypes.Review = null;
    reviews.mapInPlace(func(r) {
      if (r.id == id) {
        let u = ReviewLib.applyReviewStatus(r, status);
        updated := ?u;
        u;
      } else r;
    });
    updated;
  };

  public shared func updateReviewProfileImage(id : Nat, profileImage : ?Text) : async ?ReviewTypes.Review {
    var updated : ?ReviewTypes.Review = null;
    reviews.mapInPlace(func(r) {
      if (r.id == id) {
        let u = { r with profileImage };
        updated := ?u;
        u;
      } else r;
    });
    updated;
  };

  public shared func addAdminReply(id : Nat, reply : Text) : async ?ReviewTypes.Review {
    var updated : ?ReviewTypes.Review = null;
    reviews.mapInPlace(func(r) {
      if (r.id == id) {
        let u = ReviewLib.applyAdminReply(r, reply);
        updated := ?u;
        u;
      } else r;
    });
    updated;
  };

  public shared func deleteReview(id : Nat) : async Bool {
    let before = reviews.size();
    let filtered = reviews.filter(func(r) { r.id != id });
    reviews.clear();
    reviews.append(filtered);
    reviews.size() < before;
  };
}
