import ReviewTypes "../types/review";
import Time "mo:core/Time";

module {
  public type Review = ReviewTypes.Review;

    public func now() : Int {
    Time.now();
  };

public func applyReviewStatus(existing : Review, status : Text) : Review {
    { existing with status };
  };

  public func applyAdminReply(existing : Review, reply : Text) : Review {
    { existing with adminReply = reply };
  };
}
