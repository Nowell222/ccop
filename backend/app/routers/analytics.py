@router.get("/leaderboard")
async def get_leaderboard(
    limit: int = 50, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)
):
    """
    Get leaderboard of users ranked by total CO2 emissions (lower is better)
    """
    # Query to get user rankings
    leaderboard_query = (
        db.query(
            User.id,
            User.username,
            func.coalesce(func.sum(Trip.co2_emission_kg), 0).label("total_co2_kg"),
            func.count(Trip.id).label("trip_count"),
        )
        .outerjoin(Trip, User.id == Trip.user_id)
        .group_by(User.id, User.username)
        .having(func.count(Trip.id) > 0)  # Only users with trips
        .order_by(func.sum(Trip.co2_emission_kg).asc())
        .limit(limit)
    )

    results = leaderboard_query.all()

    leaderboard = []
    for rank, result in enumerate(results, start=1):
        leaderboard.append(
            {
                "rank": rank,
                "username": result.username,
                "total_co2_kg": float(result.total_co2_kg),
                "trip_count": result.trip_count,
                "is_current_user": result.id == current_user.id,
            }
        )

    return leaderboard
