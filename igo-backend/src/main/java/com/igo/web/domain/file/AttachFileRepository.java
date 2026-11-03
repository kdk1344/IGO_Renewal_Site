package com.igo.web.domain.file;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface AttachFileRepository extends JpaRepository<AttachFile, Long>{

  List<AttachFile> findByRefTypeAndRefId(String refType, Long refId);

  @Query("select af from AttachFile af where af.refType = :refType and af.refId in :refIds")
  List<AttachFile> findByRefTypeAndRefIdIn(@Param("refType") String refType, @Param("refIds") List<Long> refIds);
  
}
