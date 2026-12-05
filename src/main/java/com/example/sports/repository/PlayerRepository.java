
package com.example.sports.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.sports.entity.Player;

public interface PlayerRepository
        extends JpaRepository<Player, Long> {

}
