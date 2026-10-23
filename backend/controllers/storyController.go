package controllers

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"net/http"
	"star-prepper/models"
	"strconv"

	"github.com/gin-gonic/gin"
)

func GetStories(c *gin.Context) {
	user := c.MustGet("currentUser").(models.User)

	db := c.MustGet("db").(*sql.DB)

	limit := 10
	offset, _ := strconv.Atoi(c.DefaultQuery("offset", "0"))

	query := `
		SELECT coalesce(json_agg(t), '[]'::json)
		FROM (
			SELECT title FROM stories WHERE user_id = $1 LIMIT $2 OFFSET $3
		) t
	`

	var rawResults json.RawMessage
	err := db.QueryRowContext(c.Request.Context(), query, user.UserId, limit, offset).Scan(&rawResults)
	if err != nil {
		fmt.Println(1)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "database error"})
		return
	}

	var finalResults []map[string]any
	err = json.Unmarshal(rawResults, &finalResults)
	if err != nil {
		fmt.Println(2)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "could not unmarshal database json"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    finalResults,
		"meta": gin.H{
			"limit":  limit,
			"offset": offset,
			"total":  len(finalResults),
		},
	})
}
